Candidatures Tracker

Application web de suivi de candidatures d'alternance et de stage. À terme, elle intégrera une assistance par IA pour rédiger des lettres de motivation et trouver des offres.

Projet personnel réalisé dans le cadre de mon apprentissage de Python, de Django, puis du développement full stack. Statut : en cours de développement.

Objectif

Centraliser une recherche d'alternance ou de stage :

suivre chaque candidature (entreprise, poste, statut, dates, notes) ;
ne plus oublier les relances ;
à terme, générer des lettres de motivation à partir des compétences et formations de l'utilisateur et des compétences exigées par le poste ;
à terme, rechercher des offres publiées via des sources officielles (La bonne alternance, France Travail).
Interface

Les maquettes de l'interface ont été réalisées avec Google Stitch (HTML et Tailwind CSS). Elles couvrent les pages suivantes :

connexion et inscription ;
tableau de bord ;
liste des candidatures et détail d'une candidature ;
générateur de lettre de motivation et liste des lettres ;
recherche d'offres.

Ces maquettes servent de base visuelle : elles seront transformées en composants React et connectées à l'API du projet.

L'interface actuellement visible dans le dépôt est une version intermédiaire, construite sur le template Adminator (Colorlib), qui sera remplacée.

État d'avancement
 Projet Django et environnement virtuel
 Modèle Candidature (statut, type de contrat, durée, localisation, mode de travail, source, description du poste, dates d'envoi et de relance)
 Administration Django
 CRUD complet avec templates Django : liste, création, modification, suppression avec confirmation
 Maquettes de l'interface (Google Stitch)
 Interface React + Tailwind CSS
 API REST (Django REST Framework)
 Authentification JWT, CORS, gestion centralisée des erreurs
 Profil utilisateur (compétences, formations, expériences)
 Tableau de bord (statistiques, relances)
 Conteneurisation avec Docker
 Intégration de l'IA (extraction des compétences d'une offre, génération de lettres)
 Recherche d'offres (La bonne alternance, France Travail)
 Déploiement cloud
Stack technique

Actuelle

Python, Django
SQLite
HTML, CSS (template Adminator, temporaire)

Prévue

Django REST Framework, authentification JWT
React, Tailwind CSS
Docker, PostgreSQL
Déploiement sur un service cloud (AWS ou GCP)
API d'IA pour la génération de texte
API La bonne alternance et France Travail pour les offres
Installation (version actuelle)

Prérequis : Python 3 et Git.

bash
# Récupérer le projet
git clone <url-du-depot>
cd <nom-du-dossier>

# Créer et activer l'environnement virtuel
python -m venv env
source env/bin/activate        # Linux / macOS
env\Scripts\activate           # Windows

# Installer les dépendances
pip install -r requirements.txt

# Créer la base de données
python manage.py migrate

# Créer un compte administrateur
python manage.py createsuperuser

# Lancer le serveur
python manage.py runserver

L'application est ensuite disponible sur http://127.0.0.1:8000/ et l'administration sur http://127.0.0.1:8000/admin/.

Structure du projet
candidaturesTracker/    configuration du projet Django
candidatures/           application principale
├── models.py           modèle Candidature
├── forms.py            formulaire de création et de modification
├── views.py            vues : liste, création, modification, suppression
├── urls.py             routes de l'application
├── templates/          pages HTML
└── statics/            fichiers CSS et JavaScript
Auteur

Ulrich Fedjo — LinkedIn