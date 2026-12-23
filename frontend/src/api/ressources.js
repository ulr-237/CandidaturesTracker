import { API_URL } from './auth'
import { requeteAuth } from './client'

// Ces trois fonctions marchent pour n'importe quelle ressource de l'API.
// Le paramètre "nom" est la fin de l'adresse : 'competences', 'formations' ou 'experiences'.

// Liste (GET) : /api/competences/
export async function listerRessource(nom) {
  const reponse = await requeteAuth(`${API_URL}/${nom}/`)
  if (!reponse.ok) {
    throw new Error('Chargement impossible')
  }
  return await reponse.json()
}

// Création (POST) : renvoie l'élément créé, avec son id
export async function creerRessource(nom, donnees) {
  const reponse = await requeteAuth(`${API_URL}/${nom}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(donnees),
  })
  if (!reponse.ok) {
    throw new Error('Création impossible')
  }
  return await reponse.json()
}

// Suppression (DELETE) : /api/competences/3/
export async function supprimerRessource(nom, id) {
  const reponse = await requeteAuth(`${API_URL}/${nom}/${id}/`, {
    method: 'DELETE',
  })
  if (!reponse.ok) {
    throw new Error('Suppression impossible')
  }
}