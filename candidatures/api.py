import logging
from rest_framework import viewsets, generics, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Candidature, Competence, Formation, Experience, Lettre
from .serializers import (
    CandidatureSerializer,
    InscriptionSerializer,
    CompetenceSerializer,
    FormationSerializer,
    ExperienceSerializer,
    LettreSerializer,
)
from .ia import TONS, ErreurIA, construire_prompt, generer_texte

logger = logging.getLogger(__name__)


class CandidatureViewSet(viewsets.ModelViewSet):
    serializer_class = CandidatureSerializer

    def get_queryset(self):
        return Candidature.objects.filter(utilisateur=self.request.user).order_by('-date_creation')

    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)

    # @action ajoute à ce ViewSet une adresse supplémentaire, en plus des 5 actions habituelles.
    # detail=True : l'adresse concerne UNE candidature -> /api/candidatures/3/generer-lettre/
    # methods=['post'] : elle n'accepte que le verbe POST
    @action(detail=True, methods=['post'], url_path='generer-lettre')
    def generer_lettre(self, request, pk=None):
        # get_object() cherche la candidature parmi celles de l'utilisateur connecté
        # (via get_queryset) : on ne peut pas générer une lettre pour la candidature d'un autre
        candidature = self.get_object()
        utilisateur = request.user

        # Le ton demandé par React, ou "professionnel" par défaut
        ton = request.data.get('ton', 'professionnel')
        if ton not in TONS:
            ton = 'professionnel'

        # Sans aucune information de profil, l'IA n'aurait rien sur quoi s'appuyer
        profil_vide = (
            not utilisateur.competences.exists()
            and not utilisateur.formations.exists()
            and not utilisateur.experiences.exists()
        )
        if profil_vide:
            return Response(
                {'detail': "Complète d'abord ton profil (compétences, formations ou expériences)."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        prompt = construire_prompt(candidature, ton)
        try:
            texte = generer_texte(prompt)
        except ErreurIA as e:
            # Le détail technique va dans les journaux du serveur, pas vers l'utilisateur
            logger.error('Échec de la génération de lettre : %s', e)
            return Response(
                {'detail': 'La génération a échoué. Réessaie dans un instant.'},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        # On renvoie le brouillon SANS l'enregistrer : l'utilisateur peut le modifier d'abord
        return Response({'contenu': texte})


# Classe PARENTE commune aux éléments qui appartiennent à un utilisateur
class ViewSetUtilisateur(viewsets.ModelViewSet):
    modele = None

    def get_queryset(self):
        return self.modele.objects.filter(utilisateur=self.request.user)

    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)


class CompetenceViewSet(ViewSetUtilisateur):
    modele = Competence
    serializer_class = CompetenceSerializer


class FormationViewSet(ViewSetUtilisateur):
    modele = Formation
    serializer_class = FormationSerializer


class ExperienceViewSet(ViewSetUtilisateur):
    modele = Experience
    serializer_class = ExperienceSerializer


# NOUVEAU : les lettres suivent exactement le même schéma, trois lignes suffisent
class LettreViewSet(ViewSetUtilisateur):
    modele = Lettre
    serializer_class = LettreSerializer


class InscriptionView(generics.CreateAPIView):
    serializer_class = InscriptionSerializer
    permission_classes = [permissions.AllowAny]