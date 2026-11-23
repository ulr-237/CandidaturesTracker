from rest_framework import viewsets
from .models import Candidature
from .serializers import CandidatureSerializer


# Un ViewSet regroupe en une seule classe toutes les actions de l'API pour un modèle.
# ModelViewSet fournit déjà les 5 actions : lister, voir une candidature, créer, modifier, supprimer.
class CandidatureViewSet(viewsets.ModelViewSet):
    # Les candidatures à exposer : toutes, les plus récentes d'abord
    # ('-date_creation' : le signe moins inverse l'ordre)
    queryset = Candidature.objects.all().order_by('-date_creation')
    # Le traducteur à utiliser pour passer de Python à JSON
    serializer_class = CandidatureSerializer