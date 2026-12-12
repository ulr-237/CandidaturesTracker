// Adresse de base de notre API Django
const API_URL = 'http://127.0.0.1:8000/api'

// Cette fonction demande à Django la liste des candidatures.
export async function listerCandidatures() {
  const reponse = await fetch(`${API_URL}/candidatures/`)

  // reponse.ok vaut true si le serveur a répondu normalement.
  // Le "!" inverse la condition : "si la réponse n'est PAS ok"
  if (!reponse.ok) {
    // throw déclenche une erreur que la page pourra attraper (comme "raise" en Python)
    throw new Error('Impossible de charger les candidatures')
  }

  // Le serveur répond avec du texte JSON : .json() le transforme en vraie liste JavaScript
  return await reponse.json()
}