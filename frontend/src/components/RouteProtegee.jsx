import { Navigate, Outlet } from 'react-router-dom'
import { estConnecte } from '../api/auth'

// Ce composant garde l'entrée des pages privées.
export default function RouteProtegee() {
  // Pas de jetons rangés : on renvoie vers la page de connexion.
  // replace : la page demandée n'est pas gardée dans l'historique (le bouton "retour" ne reboucle pas)
  if (!estConnecte()) {
    return <Navigate to="/connexion" replace />
  }
  // Connecté : on affiche les pages enfants (Outlet = leur emplacement)
  return <Outlet />
}