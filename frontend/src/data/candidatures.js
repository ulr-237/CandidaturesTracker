// Pour chaque statut : le texte à afficher (label) et les classes Tailwind de la pastille.
// La clé (a_envoyer, envoyee...) est le code stocké en base par Django.
// Dans les classes : bg-xxx = couleur de fond, text-xxx = couleur du texte,
// border-xxx = couleur de bordure, et "dark:" = la valeur utilisée en mode sombre.
export const STATUTS = {
  a_envoyer: { label: 'À envoyer', couleur: 'bg-slate-100 text-slate-600 border-slate-300 dark:bg-slate-700/50 dark:text-slate-300 dark:border-slate-600' },
  envoyee: { label: 'Envoyée', couleur: 'bg-blue-50 text-blue-600 border-blue-300 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30' },
  relancee: { label: 'Relancée', couleur: 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30' },
  entretien: { label: 'Entretien', couleur: 'bg-purple-50 text-purple-600 border-purple-300 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30' },
  refusee: { label: 'Refusée', couleur: 'bg-rose-50 text-rose-600 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30' },
  acceptee: { label: 'Acceptée', couleur: 'bg-emerald-50 text-emerald-600 border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30' },
}

// Même principe pour le type de contrat et le mode de travail
export const CONTRATS = { alternance: 'Alternance', stage: 'Stage', non_precise: 'Non précisé' }
export const MODES = { sur_site: 'Sur site', hybride: 'Hybride', teletravail: 'Télétravail', non_precise: '' }

// Cette fonction répond à la question : "cette candidature est-elle à relancer ?"
// Elle renvoie true (oui) ou false (non).
export function aRelancer(candidature) {
  // Si le statut n'est ni "envoyee" ni "relancee", il n'y a rien à relancer
  if (candidature.statut !== 'envoyee' && candidature.statut !== 'relancee') {
    return false
  }

  // S'il n'y a pas de date de relance prévue, il n'y a rien à relancer
  if (candidature.date_relance === null) {
    return false
  }

  // La date d'aujourd'hui en texte, par exemple "2026-12-12" :
  // .slice(0, 10) garde les 10 premiers caractères (comme [:10] en Python)
  const aujourdhui = new Date().toISOString().slice(0, 10)

  // On compare deux textes de dates : ça marche car le format année-mois-jour
  // se range dans l'ordre chronologique
  return candidature.date_relance <= aujourdhui
}