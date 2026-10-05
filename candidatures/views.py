from django.shortcuts import render
from django.http import HttpResponse
from .models import Candidature
# Create your views here.


def liste_candidatures(request):
    candidatures = Candidature.objects.all()
    context = {
        'candidatures': candidatures
    }
    return render(request, 'candidatures/liste_candidatures.html', context)

