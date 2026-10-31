// ======================================================
// DONNÉES FICTIVES
// Les noms des champs (entreprise, poste, statut...) sont les mêmes que dans le modèle Django "Candidature" (models.py).
// ======================================================

export const candidatures = [
  { id: 1, entreprise: 'NovaTech', poste: 'Développeur Full Stack', type_contrat: 'alternance', localisation: 'Paris', mode_travail: 'hybride', date_envoie: '2026-10-12', date_relance: null, statut: 'entretien' },
  { id: 2, entreprise: 'Webline', poste: 'Développeur React', type_contrat: 'alternance', localisation: 'Courbevoie', mode_travail: 'sur_site', date_envoie: '2026-10-05', date_relance: '2026-10-15', statut: 'envoyee' },
  { id: 3, entreprise: 'Digital Horizon', poste: 'Chef de projet digital', type_contrat: 'alternance', localisation: 'La Défense', mode_travail: 'hybride', date_envoie: '2026-10-20', date_relance: '2026-11-10', statut: 'envoyee' },
  { id: 4, entreprise: 'Atlas Conseil', poste: 'Développeur Web', type_contrat: 'stage', localisation: 'Nanterre', mode_travail: 'teletravail', date_envoie: '2026-09-28', date_relance: '2026-10-30', statut: 'relancee' },
  { id: 5, entreprise: 'Cloudia', poste: 'Développeur Python / Django', type_contrat: 'alternance', localisation: 'Nantes', mode_travail: 'teletravail', date_envoie: '2026-10-25', date_relance: '2026-11-08', statut: 'envoyee' },
  { id: 6, entreprise: 'Pixelforge', poste: 'Intégrateur Web', type_contrat: 'stage', localisation: 'Paris', mode_travail: 'sur_site', date_envoie: '2026-09-15', date_relance: null, statut: 'refusee' },
  { id: 7, entreprise: 'Lumio', poste: 'Développeur Full Stack', type_contrat: 'alternance', localisation: 'Paris', mode_travail: 'hybride', date_envoie: '2026-09-10', date_relance: null, statut: 'acceptee' },
  { id: 8, entreprise: 'Brightly', poste: 'Product Owner junior', type_contrat: 'alternance', localisation: 'La Défense', mode_travail: 'hybride', date_envoie: null, date_relance: null, statut: 'a_envoyer' },
]


export const STATUTS = {
  a_envoyer: { label: 'À envoyer', couleur: 'bg-slate-100 text-slate-600 border-slate-300 dark:bg-slate-700/50 dark:text-slate-300 dark:border-slate-600' },
  envoyee: { label: 'Envoyée', couleur: 'bg-blue-50 text-blue-600 border-blue-300 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30' },
  relancee: { label: 'Relancée', couleur: 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30' },
  entretien: { label: 'Entretien', couleur: 'bg-purple-50 text-purple-600 border-purple-300 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30' },
  refusee: { label: 'Refusée', couleur: 'bg-rose-50 text-rose-600 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30' },
  acceptee: { label: 'Acceptée', couleur: 'bg-emerald-50 text-emerald-600 border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30' },
}

export const CONTRATS = { alternance: 'Alternance', stage: 'Stage', non_precise: 'Non précisé' }
export const MODES = { sur_site: 'Sur site', hybride: 'Hybride', teletravail: 'Télétravail', non_precise: '' }

// Cette fonction répond à la question : "cette candidature est-elle à relancer ?" Elle renvoie true (oui) ou false (non).
// "À relancer" n'est pas un statut : on le calcule avec cette fonction.
export function aRelancer(candidature) {
  if (candidature.statut !== 'envoyee' && candidature.statut !== 'relancee') {
    return false
  }

  if (candidature.date_relance === null) {
    return false
  }
  const aujourdhui = new Date().toISOString().slice(0, 10)
  return candidature.date_relance <= aujourdhui
}