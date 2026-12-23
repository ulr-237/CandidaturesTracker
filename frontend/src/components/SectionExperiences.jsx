import { useState, useEffect } from 'react'
import { listerRessource, creerRessource, supprimerRessource } from '../api/ressources'
import { formaterPeriode } from '../utils'

const formulaireVide = { poste: '', entreprise: '', annee_debut: '', annee_fin: '', missions: '' }

const styleChamp =
  'h-10 px-3 w-full rounded-lg bg-slate-100 dark:bg-[#1e293b] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700/70 text-body-md focus:outline-none focus:ring-2 focus:ring-blue-500/30'

export default function SectionExperiences() {
  const [experiences, setExperiences] = useState([])
  const [formulaire, setFormulaire] = useState(formulaireVide)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    async function charger() {
      try {
        const donnees = await listerRessource('experiences')
        setExperiences(donnees)
      } catch (err) {
        setErreur('Impossible de charger les expériences.')
      }
    }
    charger()
  }, [])

  function changer(e) {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value })
  }

  async function ajouter(e) {
    e.preventDefault()
    setErreur('')

    // Une année de fin vide doit être envoyée comme null
    const donnees = { ...formulaire }
    if (donnees.annee_fin === '') {
      donnees.annee_fin = null
    }

    try {
      await creerRessource('experiences', donnees)
      const liste = await listerRessource('experiences')
      setExperiences(liste)
      setFormulaire(formulaireVide)
    } catch (err) {
      setErreur("L'ajout a échoué. Vérifie les champs.")
    }
  }

  async function supprimer(id) {
    try {
      await supprimerRessource('experiences', id)
      const restantes = []
      for (const x of experiences) {
        if (x.id !== id) {
          restantes.push(x)
        }
      }
      setExperiences(restantes)
    } catch (err) {
      setErreur('La suppression a échoué.')
    }
  }

  return (
    <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm mb-6">
      <div className="flex items-center gap-2 mb-1">
        <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">work</span>
        <h2 className="text-headline-md text-slate-900 dark:text-white">Expériences</h2>
      </div>
      <p className="text-body-sm text-slate-500 dark:text-slate-400 mb-4">
        Stages, emplois, projets : les missions que tu y as menées nourrissent tes lettres.
      </p>

      {erreur && <p className="mb-4 text-body-md text-rose-600 dark:text-rose-400">{erreur}</p>}

      {experiences.length === 0 && (
        <p className="mb-4 text-body-md text-slate-500 dark:text-slate-400">Aucune expérience pour le moment.</p>
      )}

      <ul className="space-y-3 mb-6">
        {experiences.map((x) => (
          <li
            key={x.id}
            className="flex items-start justify-between gap-4 p-4 rounded-lg bg-slate-50 dark:bg-[#161e2e] border border-slate-200 dark:border-slate-800"
          >
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{x.poste}</p>
              <p className="text-body-sm text-slate-600 dark:text-slate-400">
                {x.entreprise} · {formaterPeriode(x.annee_debut, x.annee_fin)}
              </p>
              {x.missions && <p className="mt-1 text-body-sm text-slate-500 dark:text-slate-400">{x.missions}</p>}
            </div>
            <button onClick={() => supprimer(x.id)} title="Supprimer" className="p-1 rounded-lg text-slate-400 hover:text-rose-600">
              <span className="material-symbols-outlined text-[20px]">delete</span>
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={ajouter} className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className={styleChamp} name="poste" value={formulaire.poste} onChange={changer} placeholder="Poste (ex : Webmestre junior)" required />
        <input className={styleChamp} name="entreprise" value={formulaire.entreprise} onChange={changer} placeholder="Entreprise" required />
        <input className={styleChamp} type="number" min="1950" max="2100" name="annee_debut" value={formulaire.annee_debut} onChange={changer} placeholder="Année de début" required />
        <input className={styleChamp} type="number" min="1950" max="2100" name="annee_fin" value={formulaire.annee_fin} onChange={changer} placeholder="Année de fin (vide si en cours)" />
        <textarea
          className={`${styleChamp} h-auto py-2 md:col-span-2`}
          name="missions"
          value={formulaire.missions}
          onChange={changer}
          rows={3}
          placeholder="Missions et résultats (facultatif) : ce que tu as fait, les outils utilisés..."
        />
        <button type="submit" className="h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-label-lg md:col-span-2 md:justify-self-end">
          Ajouter l'expérience
        </button>
      </form>
    </section>
  )
}