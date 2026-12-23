import { useState, useEffect } from 'react'
import { listerRessource, creerRessource, supprimerRessource } from '../api/ressources'
import { formaterPeriode } from '../utils'

const formulaireVide = { intitule: '', etablissement: '', annee_debut: '', annee_fin: '', description: '' }

const styleChamp =
  'h-10 px-3 w-full rounded-lg bg-slate-100 dark:bg-[#1e293b] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700/70 text-body-md focus:outline-none focus:ring-2 focus:ring-blue-500/30'

export default function SectionFormations() {
  const [formations, setFormations] = useState([])
  const [formulaire, setFormulaire] = useState(formulaireVide)
  const [erreur, setErreur] = useState('')

  // Chargement de la liste à l'ouverture de la page
  useEffect(() => {
    async function charger() {
      try {
        const donnees = await listerRessource('formations')
        setFormations(donnees)
      } catch (err) {
        setErreur('Impossible de charger les formations.')
      }
    }
    charger()
  }, [])

  // Une seule fonction pour tous les champs (grâce à l'attribut name de chaque champ)
  function changer(e) {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value })
  }

  async function ajouter(e) {
    e.preventDefault()
    setErreur('')

    // Django refuse '' pour un nombre : une année de fin vide doit être envoyée comme null
    const donnees = { ...formulaire }
    if (donnees.annee_fin === '') {
      donnees.annee_fin = null
    }

    try {
      await creerRessource('formations', donnees)
      // On recharge la liste depuis Django : elle revient déjà triée (les plus récentes d'abord)
      const liste = await listerRessource('formations')
      setFormations(liste)
      setFormulaire(formulaireVide)
    } catch (err) {
      setErreur("L'ajout a échoué. Vérifie les champs.")
    }
  }

  async function supprimer(id) {
    try {
      await supprimerRessource('formations', id)
      const restantes = []
      for (const f of formations) {
        if (f.id !== id) {
          restantes.push(f)
        }
      }
      setFormations(restantes)
    } catch (err) {
      setErreur('La suppression a échoué.')
    }
  }

  return (
    <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm mb-6">
      <div className="flex items-center gap-2 mb-1">
        <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">school</span>
        <h2 className="text-headline-md text-slate-900 dark:text-white">Formations</h2>
      </div>
      <p className="text-body-sm text-slate-500 dark:text-slate-400 mb-4">Tes diplômes et cursus, du plus récent au plus ancien.</p>

      {erreur && <p className="mb-4 text-body-md text-rose-600 dark:text-rose-400">{erreur}</p>}

      {formations.length === 0 && (
        <p className="mb-4 text-body-md text-slate-500 dark:text-slate-400">Aucune formation pour le moment.</p>
      )}

      {/* Une carte par formation */}
      <ul className="space-y-3 mb-6">
        {formations.map((f) => (
          <li
            key={f.id}
            className="flex items-start justify-between gap-4 p-4 rounded-lg bg-slate-50 dark:bg-[#161e2e] border border-slate-200 dark:border-slate-800"
          >
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{f.intitule}</p>
              <p className="text-body-sm text-slate-600 dark:text-slate-400">
                {f.etablissement} · {formaterPeriode(f.annee_debut, f.annee_fin)}
              </p>
              {/* Une description vide ('') compte comme "faux" : le bloc n'apparaît alors pas */}
              {f.description && (
                <p className="mt-1 text-body-sm text-slate-500 dark:text-slate-400">{f.description}</p>
              )}
            </div>
            <button onClick={() => supprimer(f.id)} title="Supprimer" className="p-1 rounded-lg text-slate-400 hover:text-rose-600">
              <span className="material-symbols-outlined text-[20px]">delete</span>
            </button>
          </li>
        ))}
      </ul>

      {/* Formulaire d'ajout */}
      <form onSubmit={ajouter} className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className={styleChamp} name="intitule" value={formulaire.intitule} onChange={changer} placeholder="Intitulé (ex : Mastère Ingénierie Web)" required />
        <input className={styleChamp} name="etablissement" value={formulaire.etablissement} onChange={changer} placeholder="Établissement" required />
        {/* type="number" : le champ n'accepte que des chiffres. min/max limitent les valeurs. */}
        <input className={styleChamp} type="number" min="1950" max="2100" name="annee_debut" value={formulaire.annee_debut} onChange={changer} placeholder="Année de début" required />
        <input className={styleChamp} type="number" min="1950" max="2100" name="annee_fin" value={formulaire.annee_fin} onChange={changer} placeholder="Année de fin (vide si en cours)" />
        <textarea
          className={`${styleChamp} h-auto py-2 md:col-span-2`}
          name="description"
          value={formulaire.description}
          onChange={changer}
          rows={2}
          placeholder="Description (facultatif) : matières clés, projets..."
        />
        <button type="submit" className="h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-label-lg md:col-span-2 md:justify-self-end">
          Ajouter la formation
        </button>
      </form>
    </section>
  )
}