from rest_framework import serializers
from .models import Candidature


# Un "serializer" traduit une candidature Python en JSON (pour l'envoyer à React)
# et le JSON reçu de React en candidature Python (pour l'enregistrer en base).
# ModelSerializer fait ce travail tout seul à partir du modèle,
# comme ModelForm le faisait pour les formulaires.
class CandidatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Candidature
        # '__all__' = tous les champs du modèle (entreprise, poste, statut, dates...)
        fields = '__all__'