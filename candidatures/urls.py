
from django.urls import path
from . import views

app_name = "candidatres"

urlpatterns = [
    path('', views.liste_candidatures, name="liste_candidatures" ),
]

