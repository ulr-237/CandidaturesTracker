from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from candidatures.api import CandidatureViewSet

# Le "router" fabrique automatiquement les adresses d'un ViewSet
router = DefaultRouter()
# register('candidatures', ...) crée /candidatures/ et /candidatures/<id>/
router.register('candidatures', CandidatureViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    # Toutes les adresses de l'API commencent par /api/
    path('api/', include(router.urls)),
    # "include" renvoie vers le fichier d'adresses de l'application (celui du fichier 1)
    path('', include('candidatures.urls')),
]