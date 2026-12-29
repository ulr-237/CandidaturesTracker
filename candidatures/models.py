from django.conf import settings
from django.db import models

# Create your models here.

class Candidature(models.Model):
    STATUT_CHOICES = [
        ('a_envoyer', 'À envoyer'),
        ('envoyee', 'Envoyée'),
        ('relancee', 'Relancée'),
        ('entretien', 'Entretien programmé'),
        ('refusee', 'Refusée'),
        ('acceptee', 'Acceptée'),
    ]

    TYPE_CONTRAT = [
        ('alternance', 'Alternance'),
        ('stage', 'Stage'),
        ('non_precise', 'Non précisé')
    ]

    MODE_TRAVAIL = [
    ('sur_site', 'Sur site'),
    ('hybride', 'Hybride'),
    ('teletravail', 'Télétravail'),
    ('non_precise', 'Non précisé'),
]

    entreprise = models.CharField(max_length=100)
    poste = models.CharField(max_length=150)
    type_contrat = models.CharField(max_length=20, choices=TYPE_CONTRAT, default='non_precise')
    duree = models.CharField(max_length=50, blank=True)
    localisation = models.CharField(max_length=100, blank=True)
    mode_travail = models.CharField(max_length=20, choices=MODE_TRAVAIL, default='non_precise')
    source = models.CharField(max_length=100, blank=True)
    lien_annonce = models.URLField(blank=True, null=True)
    site_web = models.URLField(blank=True, null=True)
    description_poste = models.TextField(blank=True)
    date_envoie = models.DateField(blank=True, null=True)
    date_relance = models.DateField(blank=True, null=True)
    statut = models.CharField(max_length=20, choices=STATUT_CHOICES, default='envoyee')
    note = models.TextField(blank=True, null=True)
    date_creation = models.DateTimeField(auto_now_add=True)

    
    # Le propriétaire de la candidature. settings.AUTH_USER_MODEL désigne le modèle des
    # utilisateurs de Django (celui de l'admin). null=True : les candidatures déjà
    # créées n'ont pas encore de propriétaire, on leur en donnera un juste après.
    utilisateur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='candidatures',
        null=True,
        blank=True,
    )



    def get_statut_css_class(self):
        correspondance = {
            'envoyee': 'info',       # bleu — vient d'être envoyée
            'relancee': 'old',        # jaune/orange — en attente, relancée
            'entretien': 'info',      # bleu — en cours de process
            'refusee': 'unavail',     # rouge — échec
            'acceptee': 'active',     # vert — succès
        }
        return correspondance.get(self.statut, 'info')

    def __str__(self):
        return f"{self.poste} chez {self.entreprise}"


class Competence(models.Model):
    CATEGORIES = [
        ('technique', 'Technique'),
        ('marketing', 'Marketing'),
        ('outil', 'Outils'),
        ('langue', 'Langue'),
        ('autre', 'Autre'),
    ]
    NIVEAUX = [
        ('debutant', 'Débutant'),
        ('intermediaire', 'Intermédiaire'),
        ('avance', 'Avancé'),
    ]

    # Le propriétaire. Ici pas de null=True : ces tables sont neuves, aucune ligne existante à gérer.
    utilisateur = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='competences')
    nom = models.CharField(max_length=100)
    categorie = models.CharField(max_length=20, choices=CATEGORIES, default='technique')
    niveau = models.CharField(max_length=20, choices=NIVEAUX, default='intermediaire')

    class Meta:
        # L'ordre par défaut quand on lit les compétences : par catégorie, puis par nom
        ordering = ['categorie', 'nom']

    def __str__(self):
        return f"{self.nom} ({self.get_niveau_display()})"


class Formation(models.Model):
    utilisateur = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='formations')
    intitule = models.CharField(max_length=150)
    etablissement = models.CharField(max_length=150)
    annee_debut = models.PositiveSmallIntegerField()
    # Vide = formation en cours
    annee_fin = models.PositiveSmallIntegerField(null=True, blank=True)
    description = models.TextField(blank=True)

    class Meta:
        # Le signe moins inverse l'ordre : les plus récentes d'abord
        ordering = ['-annee_debut']

    def __str__(self):
        return f"{self.intitule} - {self.etablissement}"


class Experience(models.Model):
    utilisateur = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='experiences')
    poste = models.CharField(max_length=150)
    entreprise = models.CharField(max_length=150)
    annee_debut = models.PositiveSmallIntegerField()
    annee_fin = models.PositiveSmallIntegerField(null=True, blank=True)
    missions = models.TextField(blank=True)

    class Meta:
        ordering = ['-annee_debut']

    def __str__(self):
        return f"{self.poste} chez {self.entreprise}"


class Lettre(models.Model):
    utilisateur = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='lettres')
    # La candidature concernée. null=True : une lettre peut ne concerner aucune
    # candidature précise (par exemple une candidature spontanée).
    candidature = models.ForeignKey(
        Candidature, on_delete=models.CASCADE, related_name='lettres', null=True, blank=True
    )
    contenu = models.TextField()
    date_creation = models.DateTimeField(auto_now_add=True)
    # auto_now=True : cette date est mise à jour automatiquement à CHAQUE enregistrement
    # (alors que auto_now_add=True ne remplit la date qu'à la création)
    date_modification = models.DateTimeField(auto_now=True)

    class Meta:
        # Les lettres modifiées le plus récemment d'abord
        ordering = ['-date_modification']

    def __str__(self):
        if self.candidature:
            return f"Lettre pour {self.candidature}"
        return "Lettre (sans candidature)"