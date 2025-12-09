from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('api/states/', views.get_states, name='get_states'),
    path('api/universities/', views.get_universities, name='get_universities'),
    path('api/university/<int:university_id>/', views.get_university_detail, name='get_university_detail'),
]