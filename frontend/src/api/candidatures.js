// Adresse de base de l'API Django
const API_URL = 'http://127.0.0.1:8000/api'
import { requeteAuth } from './client'

// ----- LIRE la liste (GET) : inchangé -----
export async function listerCandidatures() {
  const reponse = await requeteAuth(`${API_URL}/candidatures/`)
  if (!reponse.ok) {
    throw new Error('Impossible de charger les candidatures')
  }
  return await reponse.json()
}

// ----- LIRE une seule candidature (GET) : sert à pré-remplir le formulaire de modification -----
export async function lireCandidature(id) {
  // Pour la candidature 3, l'adresse est http://127.0.0.1:8000/api/candidatures/3/
  const reponse = await requeteAuth(`${API_URL}/candidatures/${id}/`)
  if (!reponse.ok) {
    throw new Error('Candidature introuvable')
  }
  return await reponse.json()
}

// ----- CRÉER (POST) -----
export async function creerCandidature(donnees) {
  // Quand on veut autre chose qu'un simple GET, on donne un 2ᵉ paramètre à fetch : des options
  const reponse = await requeteAuth(`${API_URL}/candidatures/`, {
    method: 'POST', // le verbe HTTP : POST = créer
    // On prévient Django que le contenu envoyé est du JSON
    headers: { 'Content-Type': 'application/json' },
    // JSON.stringify transforme l'objet JavaScript en texte JSON (comme json.dumps en Python)
    body: JSON.stringify(donnees),
  })
  if (!reponse.ok) {
    throw new Error('Impossible de créer la candidature')
  }
  return await reponse.json()
}

// ----- MODIFIER (PATCH) -----
export async function modifierCandidature(id, donnees) {
  const reponse = await requeteAuth(`${API_URL}/candidatures/${id}/`, {
    method: 'PATCH', // PATCH = modifier seulement les champs envoyés
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(donnees),
  })
  if (!reponse.ok) {
    throw new Error('Impossible de modifier la candidature')
  }
  return await reponse.json()
}

// ----- SUPPRIMER (DELETE) -----
export async function supprimerCandidature(id) {
  const reponse = await requeteAuth(`${API_URL}/candidatures/${id}/`, {
    method: 'DELETE',
  })
  if (!reponse.ok) {
    // reponse.status = le code numérique de la réponse (404, 500...).
    // Il nous dit pourquoi le serveur a refusé.
    throw new Error(`Suppression refusée par le serveur (code ${reponse.status})`)
  }
}
  // Pas de reponse.json() ici : après une suppression, Django répond "204 : pas de contenu"