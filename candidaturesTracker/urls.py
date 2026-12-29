from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from candidatures.api import (
    CandidatureViewSet,
    CompetenceViewSet,
    FormationViewSet,
    ExperienceViewSet,
    InscriptionView,
    LettreViewSet,
)

router = DefaultRouter()
router.register('candidatures', CandidatureViewSet, basename='candidature')
router.register('competences', CompetenceViewSet, basename='competence')
router.register('formations', FormationViewSet, basename='formation')
router.register('experiences', ExperienceViewSet, basename='experience')
router.register('lettres', LettreViewSet, basename='lettre')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/inscription/', InscriptionView.as_view(), name='inscription'),
    path('api/', include(router.urls)),
    # path('', include('candidatures.urls')),
]