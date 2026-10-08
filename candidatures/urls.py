
from django.urls import path
from . import views

app_name = "candidatures"

urlpatterns = [
    path('', views.liste_candidatures, name="liste_candidatures" ),
    path('nouvelle/', views.creer_candidature, name='creer_candidature'),
]

