from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
# Les deux vues fournies par SimpleJWT : connexion (obtenir les jetons) et renouvellement
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from candidatures.api import CandidatureViewSet, InscriptionView

router = DefaultRouter()
# basename est maintenant obligatoire : sans l'attribut "queryset", DRF ne peut plus
# deviner le nom du modèle tout seul
router.register('candidatures', CandidatureViewSet, basename='candidature')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/inscription/', InscriptionView.as_view(), name='inscription'),
    path('api/', include(router.urls)),
    # Les anciennes pages Django (HTML) sont désactivées : elles affichaient TOUTES les
    # candidatures sans demander de connexion. React les remplace.
    # path('', include('candidatures.urls')),
]