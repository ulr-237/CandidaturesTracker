from django import forms
from .models import Candidature

class CandidatureForm(forms.ModelForm):

    class Meta:
        model = Candidature
        fields = ['entreprise', 'poste', 'type_contrat', 'lien_annonce',
                  'site_web', 'date_envoie', 'statut', 'note']
        widgets = {
            'entreprise': forms.TextInput(attrs={'class': 'input'}),
            'poste': forms.TextInput(attrs={'class': 'input'}),
            'type_contrat': forms.Select(attrs={'class': 'select'}),
            'statut': forms.Select(attrs={'class': 'select'}),
            'lien_annonce': forms.URLInput(attrs={'class': 'input'}),
            'site_web': forms.URLInput(attrs={'class': 'input'}),
            'date_envoie': forms.DateInput(format='%Y-%m-%d', attrs={'class': 'input', 'type': 'date'}),   # type: 'date'  le navigateur affiche un calendrier cliquable
            'note': forms.Textarea(attrs={'class': 'textarea', 'rows': 4}),
        }