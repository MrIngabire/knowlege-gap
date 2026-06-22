from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import DiagnosticQuestion, LearningResource, KnowledgeConcept, AssessmentResult
from .serializers import QuestionSerializer, ResourceSerializer

@api_view(['GET'])
def fetch_assessment(request):
    """Sends the pre-seeded questions to the React frontend."""
    questions = DiagnosticQuestion.objects.all()
    serializer = QuestionSerializer(questions, many=True)
    
    # Format options into an array for the frontend
    formatted_data = []
    for item in serializer.data:
        formatted_data.append({
            "id": item['id'],
            "topic": item['topic'],
            "text": item['text'],
            "options": [item['option_a'], item['option_b'], item['option_c'], item['option_d']]
        })
        
    return Response(formatted_data)


@api_view(['GET'])
def fetch_dashboard(request, email):
    """Retrieves the most recent assessment result for a specific student."""
    # Grab the latest result based on the timestamp
    latest_result = AssessmentResult.objects.filter(student_email=email).order_by('-created_at').first()
    
    if latest_result:
        return Response({
            "overallMastery": latest_result.overall_mastery,
            "activeGaps": latest_result.active_gaps,
            "recommendations": latest_result.recommendations
        })
    else:
        # If they haven't taken a test yet, return empty defaults
        return Response({
            "overallMastery": 100,
            "activeGaps": [],
            "recommendations": []
        })


@api_view(['POST'])
def evaluate_student(request):
    """Evaluates answers, prints debugging data, saves to DB, and returns results."""
    student_answers = request.data.get('answers', {})
    student_email = request.data.get('email', 'student@uok.ac.rw')
    
    print(f"\n--- STARTING ALGORITHM FOR: {student_email} ---")
    print(f"Received Answers from React: {student_answers}")
    
    detected_gaps = []
    recommendations = []
    
    for q_id_str, selected_option in student_answers.items():
        print(f"\nEvaluating -> ID: {q_id_str} | User Selected: '{selected_option}'")
        
        try:
            # Safely extract the integer ID (e.g., 'q1' -> 1)
            q_id = int(str(q_id_str).replace('q', ''))
            question = DiagnosticQuestion.objects.get(id=q_id)
            
            # Use .strip() to eliminate accidental spaces typed in the Django Admin
            option_map = {
                str(question.option_a).strip(): 'A',
                str(question.option_b).strip(): 'B',
                str(question.option_c).strip(): 'C',
                str(question.option_d).strip(): 'D'
            }
            
            clean_selected = str(selected_option).strip()
            selected_letter = option_map.get(clean_selected)
            
            print(f"Mapped Letter: {selected_letter} | DB Correct Answer: {question.correct_option}")
            
            # If the student gets it wrong, flag the concept as a Knowledge Gap
            if selected_letter != question.correct_option:
                print("Result: INCORRECT! Knowledge Gap Detected.")
                concept = question.concept
                
                # Ensure we don't add duplicate gaps
                if not any(gap['concept'] == concept.name for gap in detected_gaps):
                    detected_gaps.append({
                        "id": concept.id,
                        "concept": concept.name,
                        "severity": "High" if question.difficulty_weight >= 1.5 else "Medium",
                        "confidence": f"{int(100 - (question.difficulty_weight * 20))}%"
                    })
                    
                    # Fetch the corresponding recommended resources
                    resources = LearningResource.objects.filter(concept=concept)
                    if not resources.exists():
                        print(f"WARNING: No resources found in DB for concept '{concept.name}'")
                        
                    for res in resources:
                        # Force it into a standard dict to prevent JSON saving errors
                        rec_data = dict(ResourceSerializer(res).data)
                        rec_data['matchScore'] = f"{90 + int(question.difficulty_weight * 5)}%"
                        recommendations.append(rec_data)
                        print(f"Action: Recommended Resource Attached -> {res.title}")
            else:
                print("Result: CORRECT! No gap recorded.")
                
        except Exception as e:
            print(f"CRITICAL ERROR on {q_id_str}: {e}")
            continue

    # Calculate mock mastery score based on gaps
    overall_mastery = 100 - (len(detected_gaps) * 15)
    
    # Floor mastery at 0%
    if overall_mastery < 0:
        overall_mastery = 0
        
    print(f"\n--- EVALUATION COMPLETE. Mastery: {overall_mastery}% ---")

    # Save the results permanently to PostgreSQL
    AssessmentResult.objects.create(
        student_email=student_email,
        overall_mastery=overall_mastery,
        active_gaps=detected_gaps,
        recommendations=recommendations
    )

    return Response({
        "overallMastery": overall_mastery,
        "activeGaps": detected_gaps,
        "recommendations": recommendations
    })