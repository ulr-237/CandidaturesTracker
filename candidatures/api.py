from rest_framework import viewsets, generics, permissions
from .models import Candidature
from .serializers import CandidatureSerializer, InscriptionSerializer


class CandidatureViewSet(viewsets.ModelViewSet):
    serializer_class = CandidatureSerializer

    # get_queryset remplace l'ancien "queryset = Candidature.objects.all()".
    # self.request.user est l'utilisateur identifié grâce au jeton JWT.
    # On ne renvoie QUE ses candidatures : c'est l'autorisation.
    def get_queryset(self):
        return Candidature.objects.filter(utilisateur=self.request.user).order_by('-date_creation')

    # Appelée automatiquement à la création : on rattache la candidature à l'utilisateur connecté
    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)


# Création d'un compte. generics.CreateAPIView = une vue qui sait seulement faire un POST.
class InscriptionView(generics.CreateAPIView):
    serializer_class = InscriptionSerializer
    # Exception à la règle "il faut être connecté" : pour s'inscrire, on n'a justement pas encore de compte
    permission_classes = [permissions.AllowAny]