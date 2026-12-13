// Adresse de base de l'API (exportée pour que les autres fichiers l'utilisent)
export const API_URL = 'http://127.0.0.1:8000/api'

// Le nom sous lequel on range les jetons dans le navigateur
const CLE_TOKENS = 'tokens'

// localStorage est un petit espace de stockage du navigateur. Les données y restent même
// après la fermeture de l'onglet. Il ne peut contenir que du TEXTE.
export function sauvegarderTokens(tokens) {
  // JSON.stringify transforme l'objet { access, refresh } en texte
  localStorage.setItem(CLE_TOKENS, JSON.stringify(tokens))
}

export function lireTokens() {
  const texte = localStorage.getItem(CLE_TOKENS)
  if (texte === null) {
    return null // rien n'est rangé : personne n'est connecté
  }
  // JSON.parse fait l'inverse : texte -> objet
  return JSON.parse(texte)
}

export function supprimerTokens() {
  localStorage.removeItem(CLE_TOKENS)
}

// true si des jetons sont rangés (donc si l'utilisateur s'est connecté)
export function estConnecte() {
  return lireTokens() !== null
}

// Envoie l'e-mail et le mot de passe à Django, et range les jetons reçus
export async function connecter(email, motDePasse) {
  const reponse = await fetch(`${API_URL}/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Django attend les clés "username" et "password". Ici, notre identifiant est l'e-mail.
    body: JSON.stringify({ username: email, password: motDePasse }),
  })
  if (!reponse.ok) {
    throw new Error('E-mail ou mot de passe incorrect.')
  }
  const tokens = await reponse.json() // { access: "...", refresh: "..." }
  sauvegarderTokens(tokens)
}

// Crée un compte. L'e-mail sert aussi de nom d'utilisateur (username).
export async function inscrire(nomComplet, email, motDePasse) {
  const reponse = await fetch(`${API_URL}/inscription/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: email, email: email, password: motDePasse, first_name: nomComplet }),
  })
  if (!reponse.ok) {
    // En cas d'erreur, Django explique champ par champ, par exemple { "username": ["..."] }
    const erreurs = await reponse.json()
    if (erreurs.username) {
      throw new Error('Cette adresse e-mail est déjà utilisée.')
    }
    if (erreurs.password) {
      throw new Error('Mot de passe invalide (8 caractères minimum).')
    }
    throw new Error("L'inscription a échoué. Vérifie les champs.")
  }
}