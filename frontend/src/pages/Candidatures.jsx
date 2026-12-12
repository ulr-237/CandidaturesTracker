// useState mémorise une valeur. useEffect exécute du code à un moment précis
// (ici : au moment où la page s'ouvre)
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
// On n'importe plus "candidatures" : les données viennent maintenant de Django
import { CONTRATS, MODES, aRelancer } from '../data/candidatures'
// On importe maintenant DEUX fonctions du fichier api/candidatures.js :
// celle qui liste, et celle qui supprime
import { listerCandidatures, supprimerCandidature } from '../api/candidatures'
import StatutBadge from '../components/StatutBadge'
import CarteStat from '../components/CarteStat'

// Transforme "2026-10-12" en "12 oct. 2026". S'il n'y a pas de date, affiche un tiret.
function formaterDate(iso) {
  if (iso === null) {
    return '—'
  }
  const date = new Date(iso) // transforme le texte en vraie date
  // toLocaleDateString met la date en forme selon la langue ('fr-FR' = français)
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
}

// Les classes communes aux listes déroulantes (écrites une fois, réutilisées deux fois)
const styleChamp =
  'h-10 pl-3 pr-8 rounded-lg bg-slate-100 dark:bg-[#1e293b] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/70 text-label-md cursor-pointer'

export default function Candidatures() {
  // ============ ZONE 1 : LA MÉMOIRE DE LA PAGE ============
  // NOUVEAU : la liste reçue de Django. Elle est vide ( [] ) au départ.
  const [candidatures, setCandidatures] = useState([])
  // NOUVEAU : true tant qu'on attend la réponse de Django
  const [chargement, setChargement] = useState(true)
  // NOUVEAU : le message d'erreur à afficher en cas de problème (vide au départ)
  const [erreur, setErreur] = useState('')

  // Ce que l'utilisateur a tapé ou choisi dans la barre de filtres
  const [recherche, setRecherche] = useState('')
  const [filtreStatut, setFiltreStatut] = useState('tous')
  const [filtreContrat, setFiltreContrat] = useState('tous')

  // NOUVEAU : useEffect exécute son contenu quand la page s'affiche.
  // Le [] à la fin veut dire : "une seule fois, à l'ouverture de la page".
  useEffect(() => {
    // On crée une petite fonction "charger", appelée juste en dessous
    async function charger() {
      // try / catch / finally : comme try / except / finally en Python
      try {
        // On demande les candidatures à Django et on attend la réponse
        const donnees = await listerCandidatures()
        // On range la réponse dans la mémoire : la page se réaffiche avec les données
        setCandidatures(donnees)
      } catch (e) {
        // Si quelque chose a échoué (Django éteint par exemple), on mémorise un message
        setErreur('Impossible de joindre le serveur. Django est-il lancé ?')
      } finally {
        // finally s'exécute dans tous les cas : le chargement est terminé
        setChargement(false)
      }
    }
    charger()
  }, [])

  // Ces deux fonctions sont maintenant DANS la page : elles lisent la liste "candidatures" mémorisée
  function compter(statut) {
    let total = 0
    for (const c of candidatures) {
      if (c.statut === statut) {
        total = total + 1
      }
    }
    return total
  }

  function compterARelancer() {
    let total = 0
    for (const c of candidatures) {
      if (aRelancer(c)) {
        total = total + 1
      }
    }
    return total
  }

    // Appelée quand on clique sur la corbeille de la candidature "c"
  async function supprimer(c) {
    // window.confirm ouvre une petite fenêtre "OK / Annuler" et renvoie true si on clique sur OK
    const confirme = window.confirm(`Supprimer « ${c.poste} » chez ${c.entreprise} ?`)
    if (!confirme) {
      return // l'utilisateur a annulé : on arrête la fonction ici
    }

    try {
      // On demande à Django de supprimer la candidature
      await supprimerCandidature(c.id)
      // Puis on la retire de la liste affichée : on reconstruit la liste sans elle
      const restantes = []
      for (const autre of candidatures) {
        if (autre.id !== c.id) {
          restantes.push(autre)
        }
      }
      setCandidatures(restantes)
      } catch (err) {
      // console.error écrit l'erreur dans la console du navigateur (touche F12)
      console.error(err)
      // err.message contient le texte de l'erreur, avec le code ajouté ci-dessus
      alert('La suppression a échoué : ' + err.message)
    }
  }

  // ============ ZONE 2 : CHOISIR LES CANDIDATURES À AFFICHER ============
  // On passe tout en minuscules pour que la recherche ignore majuscules et minuscules
  const texte = recherche.toLowerCase()
  // Liste vide qu'on va remplir (comme visibles = [] en Python)
  const visibles = []

  for (const c of candidatures) {
    // Test 1 : la recherche. On colle entreprise + poste + lieu dans un seul texte
    // et on regarde si le texte tapé s'y trouve (.includes ~ "in" en Python)
    const texteCandidature = (c.entreprise + ' ' + c.poste + ' ' + c.localisation).toLowerCase()
    const okRecherche = texteCandidature.includes(texte)

    // Test 2 : le statut choisi dans la liste déroulante
    let okStatut = false
    if (filtreStatut === 'tous') {
      okStatut = true
    } else if (filtreStatut === 'a_relancer') {
      okStatut = aRelancer(c)
    } else {
      okStatut = c.statut === filtreStatut
    }

    // Test 3 : le type de contrat ( || veut dire "ou" )
    const okContrat = filtreContrat === 'tous' || c.type_contrat === filtreContrat

    // Si les 3 tests sont réussis ( && veut dire "et" ), on garde la candidature.
    // .push() ajoute à la fin de la liste, comme .append() en Python
    if (okRecherche && okStatut && okContrat) {
      visibles.push(c)
    }
  }

  // ============ ZONE 3 : CE QUI S'AFFICHE ============
  return (
    <div className="pb-16">
      {/* ----- En-tête : titre à gauche, bouton à droite ----- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-headline-lg text-slate-900 dark:text-white">Mes candidatures</h1>
          <p className="text-body-md text-slate-600 dark:text-slate-400 mt-1">
            Retrouve et organise toutes tes démarches au même endroit.
          </p>
        </div>
        <Link
          to="/candidatures/nouvelle"
          className="h-10 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-label-lg flex items-center gap-2 self-start md:self-auto"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span>Nouvelle candidature</span>
        </Link>
      </div>

      {/* ----- Les 6 cartes de statistiques ----- */}
      {/* 2 colonnes sur mobile, 3 sur écran moyen, 6 sur grand écran */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {/* Avec "..." on donne un texte. Avec {...} on donne une valeur JavaScript */}
        <CarteStat titre="Total" valeur={candidatures.length} unite="postes" icone="layers" couleur="text-slate-500 dark:text-slate-400" />
        <CarteStat titre="Envoyées" valeur={compter('envoyee')} unite="en attente" icone="send" couleur="text-blue-600 dark:text-blue-400" />
        <CarteStat titre="À relancer" valeur={compterARelancer()} unite="à faire" icone="alarm_on" couleur="text-orange-600 dark:text-orange-400" />
        <CarteStat titre="Entretiens" valeur={compter('entretien')} unite="programmés" icone="calendar_month" couleur="text-purple-600 dark:text-purple-400" />
        <CarteStat titre="Acceptées" valeur={compter('acceptee')} unite="offres" icone="check_circle" couleur="text-emerald-600 dark:text-emerald-400" />
        <CarteStat titre="Refusées" valeur={compter('refusee')} unite="fermées" icone="cancel" couleur="text-slate-500 dark:text-slate-400" />
      </div>

      {/* ----- Barre de recherche et filtres ----- */}
      <div className="bg-white dark:bg-[#161e2e] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm mb-6">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
              search
            </span>
            {/* value={recherche} : le champ affiche toujours la valeur mémorisée.
                onChange : à chaque lettre tapée, e.target.value contient le texte saisi
                et on le range dans la mémoire avec setRecherche. */}
            <input
              type="search"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher par entreprise, poste, lieu..."
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-slate-100 dark:bg-[#1e293b] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700/70 text-body-md placeholder:text-slate-400"
            />
          </div>

          {/* Même principe pour les listes : chaque <option value="..."> porte un code mémorisé */}
          <select className={styleChamp} value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}>
            <option value="tous">Tous les statuts</option>
            <option value="a_envoyer">À envoyer</option>
            <option value="envoyee">Envoyée</option>
            <option value="relancee">Relancée</option>
            <option value="entretien">Entretien</option>
            <option value="acceptee">Acceptée</option>
            <option value="refusee">Refusée</option>
            <option value="a_relancer">À relancer</option>
          </select>

          <select className={styleChamp} value={filtreContrat} onChange={(e) => setFiltreContrat(e.target.value)}>
            <option value="tous">Tous les contrats</option>
            <option value="alternance">Alternance</option>
            <option value="stage">Stage</option>
          </select>
        </div>
      </div>

      {/* ----- Résultats ----- */}
      <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
        {/* NOUVEAU : pendant qu'on attend la réponse de Django */}
        {chargement && (
          <div className="p-10 text-center text-slate-500 dark:text-slate-400 text-body-md">
            Chargement des candidatures...
          </div>
        )}

        {/* NOUVEAU : si la requête a échoué, on affiche le message d'erreur mémorisé */}
        {erreur && (
          <div className="p-10 text-center text-rose-600 dark:text-rose-400 text-body-md">{erreur}</div>
        )}

        {/* MODIFIÉ : le "!" veut dire "non". On affiche "Aucune candidature" seulement si on
            n'est PAS en chargement, s'il n'y a PAS d'erreur, et si la liste est vide */}
        {!chargement && !erreur && visibles.length === 0 && (
          <div className="p-10 text-center text-slate-500 dark:text-slate-400 text-body-md">
            Aucune candidature ne correspond à ta recherche.
          </div>
        )}

        {visibles.length > 0 && (
          // overflow-x-auto : si le tableau est trop large (mobile), on peut le faire défiler
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100/80 dark:bg-[#161e2e] text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 text-label-sm uppercase h-11">
                  <th className="px-4 py-2">Entreprise</th>
                  <th className="px-4 py-2">Poste</th>
                  <th className="px-4 py-2">Contrat</th>
                  <th className="px-4 py-2">Localisation</th>
                  <th className="px-4 py-2">Date d'envoi</th>
                  <th className="px-4 py-2">Prochaine relance</th>
                  <th className="px-4 py-2">Statut</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="text-body-md divide-y divide-slate-100 dark:divide-slate-800 text-slate-900 dark:text-slate-100">
                {/* .map() répète un bloc pour chaque élément de la liste :
                    "pour chaque candidature c de visibles, crée une ligne <tr>" (comme {% for %} en Django) */}
                {visibles.map((c) => {
                  // Date de relance en gris par défaut, en orange et en gras si la candidature est à relancer
                  let styleRelance = 'text-slate-600 dark:text-slate-400'
                  if (aRelancer(c)) {
                    styleRelance = 'font-semibold text-orange-600 dark:text-orange-400'
                  }

                  return (
                    // key={c.id} : React a besoin d'un identifiant unique par ligne pour les suivre
                    <tr key={c.id} className="h-16 hover:bg-slate-50 dark:hover:bg-[#161e2e]">
                      <td className="px-4">
                        <div className="flex items-center gap-3">
                          {/* Les 2 premières lettres de l'entreprise (comme entreprise[:2] en Python) */}
                          <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs uppercase">
                            {c.entreprise.slice(0, 2)}
                          </div>
                          <span className="font-semibold">{c.entreprise}</span>
                        </div>
                      </td>
                                            <td className="px-4">
                        <div className="flex items-center gap-1">
                          {/* Crayon : mène au formulaire de modification de CETTE candidature */}
                          <Link
                            to={`/candidatures/${c.id}/modifier`}
                            title="Modifier"
                            className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <span className="material-symbols-outlined text-[20px]">edit</span>
                          </Link>
                          {/* () => supprimer(c) : une fonction qui n'est exécutée qu'AU CLIC.
                              Écrire onClick={supprimer(c)} la lancerait dès l'affichage de la page ! */}
                          <button
                            onClick={() => supprimer(c)}
                            title="Supprimer"
                            className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <span className="material-symbols-outlined text-[20px]">delete</span>
                          </button>
                        </div>
                      </td>
                      <td className="px-4">
                        {/* `/candidatures/${c.id}` donne par exemple /candidatures/3 */}
                        <Link to={`/candidatures/${c.id}`} className="font-medium hover:text-blue-600 dark:hover:text-blue-400">
                          {c.poste}
                        </Link>
                      </td>
                      {/* CONTRATS[c.type_contrat] : on traduit le code en texte, comme un dictionnaire Python */}
                      <td className="px-4 text-body-sm">{CONTRATS[c.type_contrat]}</td>
                      <td className="px-4 text-body-sm text-slate-600 dark:text-slate-400">
                        <span className="block">{c.localisation}</span>
                        <span className="block text-label-sm text-slate-400">{MODES[c.mode_travail]}</span>
                      </td>
                      <td className="px-4 text-body-sm text-slate-600 dark:text-slate-400">{formaterDate(c.date_envoie)}</td>
                      <td className={`px-4 text-body-sm ${styleRelance}`}>{formaterDate(c.date_relance)}</td>
                      <td className="px-4">
                        <StatutBadge statut={c.statut} />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}