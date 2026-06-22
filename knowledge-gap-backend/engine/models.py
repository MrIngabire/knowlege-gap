from django.db import models

class KnowledgeConcept(models.Model):
    """
    Represents the specific academic micro-concepts (e.g., 'Database Normalization', 'Polymorphism').
    Both questions and resources will be tagged with these to enable the Cosine Similarity matching.
    """
    name = models.CharField(max_length=255, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class DiagnosticQuestion(models.Model):
    """
    The pre-seeded IT questions. Includes an IRT difficulty parameter for future algorithmic scaling.
    """
    concept = models.ForeignKey(KnowledgeConcept, on_delete=models.CASCADE, related_name='questions')
    text = models.TextField()
    
    # Standard multiple choice options
    option_a = models.CharField(max_length=255)
    option_b = models.CharField(max_length=255)
    option_c = models.CharField(max_length=255)
    option_d = models.CharField(max_length=255)
    
    # Store the correct answer explicitly (e.g., 'A', 'B', 'C', 'D')
    correct_option = models.CharField(max_length=1, choices=[
        ('A', 'Option A'), ('B', 'Option B'), ('C', 'Option C'), ('D', 'Option D')
    ])
    
    # Item Response Theory (IRT) baseline parameter
    difficulty_weight = models.FloatField(default=1.0, help_text="Algorithmic weight for this specific question.")

    def __str__(self):
        return f"{self.concept.name} - Question {self.id}"


class LearningResource(models.Model):
    """
    The multimedia remedial materials. Tagged to a concept so the recommendation engine can filter them.
    """
    RESOURCE_TYPES = [
        ('Video', 'Video Lesson'),
        ('PDF', 'PDF Document'),
        ('Interactive', 'Interactive Tutorial')
    ]

    concept = models.ForeignKey(KnowledgeConcept, on_delete=models.CASCADE, related_name='resources')
    title = models.CharField(max_length=255)
    resource_type = models.CharField(max_length=50, choices=RESOURCE_TYPES)
    
    # Storing duration (for videos) or pages (for PDFs) dynamically
    length_metric = models.CharField(max_length=50, help_text="e.g., '12 mins' or '4 pages'")
    description = models.TextField()
    url = models.URLField(max_length=500, help_text="Link to the cached or external resource.")

    def __str__(self):
        return f"[{self.resource_type}] {self.title}"
    

class AssessmentResult(models.Model):
    """
    Stores the algorithmic output of a student's assessment.
    Utilizes PostgreSQL's JSONField to efficiently store complex nested arrays of gaps and resources.
    """
    student_email = models.EmailField(help_text="The email the student used to log in.")
    overall_mastery = models.IntegerField()
    
    # Storing the exact arrays your algorithm outputs
    active_gaps = models.JSONField(default=list)
    recommendations = models.JSONField(default=list)
    
    # Automatically tracks when the quiz was taken
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Result for {self.student_email} - {self.overall_mastery}%"