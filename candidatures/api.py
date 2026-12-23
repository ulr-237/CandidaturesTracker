from rest_framework import viewsets, generics, permissions
from .models import Candidature, Competence, Formation, Experience
from .serializers import (
    CandidatureSerializer,
    InscriptionSerializer,
    CompetenceSerializer,
    FormationSerializer,
    ExperienceSerializer,
)


class CandidatureViewSet(viewsets.ModelViewSet):
    serializer_class = CandidatureSerializer

    def get_queryset(self):
        return Candidature.objects.filter(utilisateur=self.request.user).order_by('-date_creation')

    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)


# Classe PARENTE : elle contient le code commun aux trois éléments du profil.
# Elle ne sert pas directement, ses "enfants" ci-dessous en héritent.
class ViewSetUtilisateur(viewsets.ModelViewSet):
    # Chaque enfant précise ici le modèle dont il s'occupe
    modele = None

    # Seulement les éléments de l'utilisateur connecté
    def get_queryset(self):
        return self.modele.objects.filter(utilisateur=self.request.user)

    # À la création, on rattache l'élément à l'utilisateur connecté
    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)


# Trois classes ENFANTS : elles héritent de tout, et ne précisent que leurs différences
class CompetenceViewSet(ViewSetUtilisateur):
    modele = Competence
    serializer_class = CompetenceSerializer


class FormationViewSet(ViewSetUtilisateur):
    modele = Formation
    serializer_class = FormationSerializer


class ExperienceViewSet(ViewSetUtilisateur):
    modele = Experience
    serializer_class = ExperienceSerializer


class InscriptionView(generics.CreateAPIView):
    serializer_class = InscriptionSerializer
    permission_classes = [permissions.AllowAny]