from django.shortcuts import render, redirect
from django.http import HttpResponse
from .models import Candidature
from .forms import CandidatureForm
# Create your views here.


def liste_candidatures(request):
    candidatures = Candidature.objects.all()
    context = {
        'candidatures': candidatures
    }
    return render(request, 'candidatures/liste_candidatures.html', context)

def creer_candidature(request):
    if request.method == 'POST':
        form = CandidatureForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('candidatures:liste_candidatures')
    else:
        form = CandidatureForm()
    context={
        'form':form
        }
    return render(request, 'candidatures/formulaire_candidature.html', context)