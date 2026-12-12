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