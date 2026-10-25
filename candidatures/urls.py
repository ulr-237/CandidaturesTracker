
from django.urls import path
from . import views

app_name = "candidatures"

urlpatterns = [
    path('', views.liste_candidatures, name="liste_candidatures" ),
    path('nouvelle/', views.creer_candidature, name='creer_candidature'),
    path('<int:pk>/modifier/', views.modifier_candidature, name="modifier_candidature"),
    path('<int:pk>/supprimer/', views.supprimer_candidature, name="supprimer_candidature"),

]

