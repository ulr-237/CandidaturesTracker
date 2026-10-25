from django.shortcuts import render, redirect, get_object_or_404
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
        'form':form,
        'titre': 'Nouvelle candidature',
        }
    return render(request, 'candidatures/formulaire_candidature.html', context)

def modifier_candidature(request, pk):
    candidature = get_object_or_404(Candidature, pk=pk)
    if request.method == 'POST':
        form = CandidatureForm(request.POST, instance = candidature)
        if form.is_valid():
            form.save()
            return redirect('candidatures:liste_candidatures')
    else:
        form=CandidatureForm(instance=candidature)
    context={
        'form':form,
        'titre':'Modifier cette candidature'
    }
    return render(request, 'candidatures/formulaire_candidature.html', context)

def supprimer_candidature(request, pk):
    candidature = get_object_or_404(Candidature, pk=pk)
    if request.method == 'POST':
        candidature.delete()
        return redirect('candidatures:liste_candidatures')

    return render(request, 'candidatures/confirmer_suppression.html', {'candidature': candidature})