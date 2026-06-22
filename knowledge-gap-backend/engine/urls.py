from django.urls import path
from . import views

urlpatterns = [
    path('api/assessment/', views.fetch_assessment, name='fetch_assessment'),
    path('api/evaluate/', views.evaluate_student, name='evaluate_student'),
    # Add this line to handle dynamic email routing:
    path('api/dashboard/<str:email>/', views.fetch_dashboard, name='fetch_dashboard'),
]