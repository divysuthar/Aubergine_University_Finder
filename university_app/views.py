from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from university_app.models import University
import json

def index(request):
    countries = University.objects.values_list('country', flat=True).distinct().order_by('country')
    return render(request, 'index.html', {'countries': countries})

@require_http_methods(["GET"])
def get_states(request):
    country = request.GET.get('country')
    if not country:
        return JsonResponse({'error': 'Country is required'}, status=400)
    
    states = University.objects.filter(country=country).values_list(
        'state_province', flat=True
    ).distinct().order_by('state_province')
    
    return JsonResponse({'states': list(states)})

@require_http_methods(["GET"])
def get_universities(request):
    country = request.GET.get('country', '').strip()
    state = request.GET.get('state', '').strip()

    query = University.objects.all()
    if country:
        query = query.filter(country__iexact=country)
    if state:
        query = query.filter(state_province__iexact=state)

    universities = query.values(
        'id', 'name', 'country', 'state_province', 'website'
    ).order_by('name')

    return JsonResponse({'universities': list(universities)})

@require_http_methods(["GET"])
def get_university_detail(request, university_id):
    try:
        university = University.objects.get(id=university_id)
        data = {
            'id': university.id,
            'name': university.name,
            'country': university.country,
            'state_province': university.state_province,
            'website': university.website,
        }
        return JsonResponse(data)
    except University.DoesNotExist:
        return JsonResponse({'error': 'University not found'}, status=404)