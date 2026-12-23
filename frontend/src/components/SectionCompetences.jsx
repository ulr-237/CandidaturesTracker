import { useState, useEffect } from 'react'
import { listerRessource, creerRessource, supprimerRessource } from '../api/ressources'

// Valeurs d'un formulaire vide (les noms sont ceux des champs du modèle Django)
const formulaireVide = { nom: '', categorie: 'technique', niveau: 'intermediaire' }

// Pour afficher le texte lisible à partir du code (comme STATUTS pour les candidatures)
const CATEGORIES = { technique: 'Technique', marketing: 'Marketing', outil: 'Outils', langue: 'Langue', autre: 'Autre' }
const NIVEAUX = { debutant: 'Débutant', intermediaire: 'Intermédiaire', avance: 'Avancé' }

const styleChamp =
  'h-10 px-3 rounded-lg bg-slate-100 dark:bg-[#1e293b] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700/70 text-body-md focus:outline-none focus:ring-2 focus:ring-blue-500/30'

export default function SectionCompetences() {
  // ============ LA MÉMOIRE ============
  const [competences, setCompetences] = useState([]) // la liste reçue de Django
  const [formulaire, setFormulaire] = useState(formulaireVide)
  const [erreur, setErreur] = useState('')

  // ============ CHARGEMENT À L'OUVERTURE ============
  useEffect(() => {
    async function charger() {
      try {
        const donnees = await listerRessource('competences')
        setCompetences(donnees)
      } catch (err) {
        setErreur('Impossible de charger les compétences.')
      }
    }
    charger()
  }, [])

  // ============ CHAQUE FRAPPE DANS UN CHAMP ============
  // e.target.name = le nom du champ, e.target.value = ce qui est tapé (comme pour le formulaire de candidature)
  function changer(e) {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value })
  }

  // ============ CLIC SUR "AJOUTER" ============
  async function ajouter(e) {
    e.preventDefault() // empêche le rechargement de la page
    setErreur('')
    try {
      // Django enregistre la compétence et la renvoie, avec son id
      const nouvelle = await creerRessource('competences', formulaire)
      // [...competences, nouvelle] crée une NOUVELLE liste : toutes les anciennes
      // compétences suivies de la nouvelle (en Python : competences + [nouvelle])
      setCompetences([...competences, nouvelle])
      setFormulaire(formulaireVide) // on vide le formulaire pour en ajouter une autre
    } catch (err) {
      setErreur("L'ajout a échoué.")
    }
  }

  // ============ CLIC SUR LA CROIX D'UNE COMPÉTENCE ============
  async function supprimer(id) {
    try {
      await supprimerRessource('competences', id)
      // On reconstruit la liste affichée sans l'élément supprimé
      const restantes = []
      for (const c of competences) {
        if (c.id !== id) {
          restantes.push(c)
        }
      }
      setCompetences(restantes)
    } catch (err) {
      setErreur('La suppression a échoué.')
    }
  }

  // ============ CE QUI S'AFFICHE ============
  return (
    <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm mb-6">
      <div className="flex items-center gap-2 mb-1">
        <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">psychology</span>
        <h2 className="text-headline-md text-slate-900 dark:text-white">Compétences</h2>
      </div>
      <p className="text-body-sm text-slate-500 dark:text-slate-400 mb-4">
        Ajoute les compétences que tu veux mettre en avant dans tes lettres.
      </p>

      {/* Message d'erreur : visible seulement s'il y en a un */}
      {erreur && <p className="mb-4 text-body-md text-rose-600 dark:text-rose-400">{erreur}</p>}

      {/* S'il n'y a aucune compétence, on le dit */}
      {competences.length === 0 && (
        <p className="mb-4 text-body-md text-slate-500 dark:text-slate-400">Aucune compétence pour le moment.</p>
      )}

      {/* La liste : une "pastille" par compétence (.map = une pastille pour chaque élément) */}
      <ul className="flex flex-wrap gap-2 mb-5">
        {competences.map((c) => (
          <li
            key={c.id}
            title={CATEGORIES[c.categorie]}
            className="inline-flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            <span className="text-body-md font-medium text-slate-900 dark:text-white">{c.nom}</span>
            <span className="text-label-sm text-slate-500 dark:text-slate-400">{NIVEAUX[c.niveau]}</span>
            {/* () => supprimer(c.id) : la fonction ne s'exécute qu'au clic */}
            <button
              onClick={() => supprimer(c.id)}
              title="Supprimer"
              className="p-0.5 rounded-full text-slate-400 hover:text-rose-600"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </li>
        ))}
      </ul>

      {/* Le formulaire d'ajout : sur une ligne (écran moyen et grand), empilé sur mobile */}
      <form onSubmit={ajouter} className="flex flex-col md:flex-row gap-3">
        <input
          className={`${styleChamp} flex-1`}
          name="nom"
          value={formulaire.nom}
          onChange={changer}
          placeholder="Ex : Python, Google Analytics, Gestion de projet..."
          required
        />
        <select className={`${styleChamp} pr-8`} name="categorie" value={formulaire.categorie} onChange={changer}>
          <option value="technique">Technique</option>
          <option value="marketing">Marketing</option>
          <option value="outil">Outils</option>
          <option value="langue">Langue</option>
          <option value="autre">Autre</option>
        </select>
        <select className={`${styleChamp} pr-8`} name="niveau" value={formulaire.niveau} onChange={changer}>
          <option value="debutant">Débutant</option>
          <option value="intermediaire">Intermédiaire</option>
          <option value="avance">Avancé</option>
        </select>
        <button type="submit" className="h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-label-lg">
          Ajouter
        </button>
      </form>
    </section>
  )
}