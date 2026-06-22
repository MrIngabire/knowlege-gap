from rest_framework import serializers
from .models import KnowledgeConcept, DiagnosticQuestion, LearningResource

class QuestionSerializer(serializers.ModelSerializer):
    # We pull the concept name directly so the frontend can display it easily
    topic = serializers.CharField(source='concept.name', read_only=True)
    
    class Meta:
        model = DiagnosticQuestion
        # Notice we do NOT send the 'correct_option' to the frontend to prevent cheating!
        fields = ['id', 'topic', 'text', 'option_a', 'option_b', 'option_c', 'option_d']

class ResourceSerializer(serializers.ModelSerializer):
    gapTarget = serializers.CharField(source='concept.name', read_only=True)
    type = serializers.CharField(source='resource_type', read_only=True)
    
    class Meta:
        model = LearningResource
        fields = ['id', 'gapTarget', 'title', 'type', 'length_metric', 'description', 'url']