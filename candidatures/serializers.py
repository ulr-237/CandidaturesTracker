from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Candidature, Competence, Formation, Experience


class CandidatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Candidature
        # exclude = tous les champs SAUF celui-ci. Le propriétaire n'apparaît ni dans les données
        # envoyées, ni dans celles reçues : ce n'est pas à React de le choisir (sinon on pourrait
        # créer des candidatures au nom d'un autre). Django le remplira lui-même.
        exclude = ['utilisateur']


# Sert à créer un compte
class InscriptionSerializer(serializers.ModelSerializer):
    # write_only : le mot de passe est accepté en entrée mais JAMAIS renvoyé dans une réponse
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'first_name']  

    # create est appelée quand les données sont valides, pour enregistrer l'utilisateur
    def create(self, validated_data):
        # create_user chiffre le mot de passe avant de l'enregistrer.
        # Ne jamais stocker un mot de passe en clair dans la base !
        return User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),   # ajouté
        )

class CompetenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Competence
        exclude = ['utilisateur']  # le propriétaire est fixé par le serveur, pas par React


class FormationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Formation
        exclude = ['utilisateur']


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        exclude = ['utilisateur']