import { API_URL, lireTokens, sauvegarderTokens, supprimerTokens } from './auth'

// Présente le "refresh" à Django pour obtenir un nouvel "access".
// Renvoie le nouvel access, ou null si le refresh est refusé (expiré par exemple).
async function renouvelerAccess(refresh) {
  const reponse = await fetch(`${API_URL}/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh: refresh }),
  })
  if (!reponse.ok) {
    return null
  }
  const donnees = await reponse.json() // { access: "..." }
  // On garde le même refresh et on remplace l'ancien access par le nouveau
  sauvegarderTokens({ access: donnees.access, refresh: refresh })
  return donnees.access
}

// Remplace fetch pour toutes les requêtes qui exigent d'être connecté.
// Elle s'utilise exactement comme fetch : requeteAuth(adresse, options)
export async function requeteAuth(url, options = {}) {
  const tokens = lireTokens()

  // On recopie les en-têtes déjà donnés (ex : Content-Type). Si options.headers n'existe pas,
  // { ...undefined } donne simplement un objet vide.
  const headers = { ...options.headers }
  if (tokens) {
    // Bearer = "porteur" : celui qui présente ce jeton est reconnu
    headers.Authorization = `Bearer ${tokens.access}`
  }

  let reponse = await fetch(url, { ...options, headers })

  // 401 = "non autorisé" : le jeton access a expiré (il dure 30 minutes).
  // On essaie une fois de le renouveler avec le refresh, puis on refait la requête.
  if (reponse.status === 401 && tokens) {
    const nouvelAccess = await renouvelerAccess(tokens.refresh)
    if (nouvelAccess) {
      headers.Authorization = `Bearer ${nouvelAccess}`
      reponse = await fetch(url, { ...options, headers })
    } else {
      // Même le refresh est refusé : il faut se reconnecter
      supprimerTokens()
      window.location.href = '/connexion' // recharge le site sur la page de connexion
    }
  }

  return reponse
}