from django.contrib import admin
from .models import KnowledgeConcept, DiagnosticQuestion, LearningResource

admin.site.register(KnowledgeConcept)
admin.site.register(DiagnosticQuestion)
admin.site.register(LearningResource)