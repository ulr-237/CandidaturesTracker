import { STATUTS } from '../data/candidatures'

// Ce composant reçoit un "statut" (par exemple 'entretien') et affiche la pastille correspondante.
// parent : c'est ce qu'on appelle une "prop" (comme le paramètre d'une fonction).
export default function StatutBadge({ statut }) {
  // On va chercher dans le dictionnaire STATUTS les infos de ce statut : son label et ses couleurs
  const infos = STATUTS[statut]

  return (
    // ${infos.couleur} : on insère ici les classes de couleur lues dans STATUTS
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-label-sm border ${infos.couleur}`}>
      {/* Les accolades { } dans le JSX affichent une valeur JavaScript */}
      {infos.label}
    </span>
  )
}