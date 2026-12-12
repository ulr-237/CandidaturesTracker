import { useState, useEffect } from 'react'
// useParams lit les parties variables de l'adresse (le "3" dans /candidatures/3/modifier).
// useNavigate permet de changer de page depuis le code.
import { useParams, useNavigate, Link } from 'react-router-dom'
import { lireCandidature, creerCandidature, modifierCandidature } from '../api/candidatures'

// Les valeurs d'un formulaire vide (les noms sont ceux des champs du modèle Django)
const formulaireVide = {
  entreprise: '',
  poste: '',
  type_contrat: 'alternance',
  statut: 'envoyee',
  localisation: '',
  mode_travail: 'non_precise',
  date_envoie: '',
  date_relance: '',
  lien_annonce: '',
  note: '',
}

// Les classes Tailwind communes aux champs (écrites une fois, réutilisées partout)
const styleLabel = 'block text-label-md text-slate-700 dark:text-slate-300 mb-1.5'
const styleBase =
  'w-full rounded-lg bg-slate-100 dark:bg-[#1e293b] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700/70 text-body-md focus:outline-none focus:ring-2 focus:ring-blue-500/30'
const styleInput = `${styleBase} h-10 px-3`
const styleSelect = `${styleBase} h-10 pl-3 pr-8`
const styleTextarea = `${styleBase} px-3 py-2`

export default function FormulaireCandidature() {
  // useParams donne un objet avec les parties variables de l'adresse.
  // Sur /candidatures/nouvelle : pas d'id (undefined). Sur /candidatures/3/modifier : id vaut "3".
  const { id } = useParams()
  const navigate = useNavigate()
  // true si on MODIFIE une candidature existante, false si on en CRÉE une
  const modeModification = id !== undefined

  // ============ LA MÉMOIRE DE LA PAGE ============
  // Un seul objet contient tous les champs du formulaire
  const [formulaire, setFormulaire] = useState(formulaireVide)
  const [erreur, setErreur] = useState('')
  // true pendant l'envoi : sert à bloquer le bouton pour éviter un double clic
  const [enCours, setEnCours] = useState(false)

  // ============ EN MODE MODIFICATION : CHARGER LA CANDIDATURE ============
  useEffect(() => {
    // En mode création, il n'y a rien à charger : on arrête là
    if (!modeModification) {
      return
    }
    async function charger() {
      try {
        const donnees = await lireCandidature(id)
        // Django renvoie null pour les champs vides, mais un champ de formulaire attend du texte.
        // On recopie donc les données en remplaçant chaque null par un texte vide.
        const propre = {}
        // for (const cle in donnees) = comme "for cle in donnees:" en Python (on parcourt les clés)
        for (const cle in donnees) {
          if (donnees[cle] === null) {
            propre[cle] = ''
          } else {
            propre[cle] = donnees[cle]
          }
        }
        setFormulaire(propre)
      } catch (err) {
        setErreur('Candidature introuvable.')
      }
    }
    charger()
  }, [id, modeModification])

  // ============ CHAQUE FRAPPE DANS UN CHAMP ============
  // e.target.name = le nom du champ (ex : "entreprise"), e.target.value = ce qui est tapé.
  function changer(e) {
    // { ...formulaire } copie tous les champs actuels. Puis [e.target.name]: e.target.value
    // remplace seulement celui qui vient de changer. Les crochets [ ] servent à utiliser
    // le CONTENU de e.target.name comme nom de clé. En Python : {**formulaire, nom: valeur}
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value })
  }

  // ============ CLIC SUR "ENREGISTRER" ============
  async function envoyer(e) {
    // Par défaut, un formulaire HTML recharge la page à l'envoi. On l'en empêche.
    e.preventDefault()
    setErreur('')
    setEnCours(true)

    // On prépare les données : Django refuse '' pour une date, il attend null
    const donnees = { ...formulaire }
    if (donnees.date_envoie === '') {
      donnees.date_envoie = null
    }
    if (donnees.date_relance === '') {
      donnees.date_relance = null
    }

    try {
      if (modeModification) {
        await modifierCandidature(id, donnees)
      } else {
        await creerCandidature(donnees)
      }
      // Tout s'est bien passé : on retourne à la liste
      navigate('/candidatures')
    } catch (err) {
      setErreur("L'enregistrement a échoué. Vérifie les champs et que Django est lancé.")
      setEnCours(false)
    }
  }

  // Le titre dépend du mode
  let titre = 'Nouvelle candidature'
  if (modeModification) {
    titre = 'Modifier la candidature'
  }

  // ============ CE QUI S'AFFICHE ============
  return (
    <div className="pb-16 max-w-3xl">
      <h1 className="text-headline-lg text-slate-900 dark:text-white mb-6">{titre}</h1>

      {/* onSubmit : s'exécute au clic sur le bouton de type "submit" ou à la touche Entrée */}
      <form
        onSubmit={envoyer}
        className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm"
      >
        {/* Grille : 1 colonne sur mobile, 2 colonnes à partir de l'écran moyen (md:) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={styleLabel}>Entreprise *</label>
            {/* name : relie le champ à la clé de l'objet formulaire.
                value : ce qui est affiché (toujours la valeur mémorisée).
                onChange={changer} : met à jour la mémoire à chaque frappe.
                required : le navigateur refuse l'envoi si le champ est vide. */}
            <input className={styleInput} name="entreprise" value={formulaire.entreprise} onChange={changer} required />
          </div>

          <div>
            <label className={styleLabel}>Poste *</label>
            <input className={styleInput} name="poste" value={formulaire.poste} onChange={changer} required />
          </div>

          <div>
            <label className={styleLabel}>Type de contrat</label>
            {/* Les value des options sont les codes du modèle Django (alternance, stage...) */}
            <select className={styleSelect} name="type_contrat" value={formulaire.type_contrat} onChange={changer}>
              <option value="alternance">Alternance</option>
              <option value="stage">Stage</option>
              <option value="non_precise">Non précisé</option>
            </select>
          </div>

          <div>
            <label className={styleLabel}>Statut</label>
            <select className={styleSelect} name="statut" value={formulaire.statut} onChange={changer}>
              <option value="a_envoyer">À envoyer</option>
              <option value="envoyee">Envoyée</option>
              <option value="relancee">Relancée</option>
              <option value="entretien">Entretien programmé</option>
              <option value="refusee">Refusée</option>
              <option value="acceptee">Acceptée</option>
            </select>
          </div>

          <div>
            <label className={styleLabel}>Localisation</label>
            <input className={styleInput} name="localisation" value={formulaire.localisation} onChange={changer} />
          </div>

          <div>
            <label className={styleLabel}>Mode de travail</label>
            <select className={styleSelect} name="mode_travail" value={formulaire.mode_travail} onChange={changer}>
              <option value="non_precise">Non précisé</option>
              <option value="sur_site">Sur site</option>
              <option value="hybride">Hybride</option>
              <option value="teletravail">Télétravail</option>
            </select>
          </div>

          <div>
            <label className={styleLabel}>Date d'envoi</label>
            {/* type="date" : le navigateur affiche un calendrier */}
            <input className={styleInput} type="date" name="date_envoie" value={formulaire.date_envoie} onChange={changer} />
          </div>

          <div>
            <label className={styleLabel}>Date de relance</label>
            <input className={styleInput} type="date" name="date_relance" value={formulaire.date_relance} onChange={changer} />
          </div>

          {/* md:col-span-2 : ce champ occupe les 2 colonnes sur écran moyen et grand */}
          <div className="md:col-span-2">
            <label className={styleLabel}>Lien de l'annonce</label>
            <input className={styleInput} type="url" name="lien_annonce" value={formulaire.lien_annonce} onChange={changer} placeholder="https://..." />
          </div>

          <div className="md:col-span-2">
            <label className={styleLabel}>Notes</label>
            <textarea className={styleTextarea} name="note" value={formulaire.note} onChange={changer} rows={4} />
          </div>
        </div>

        {/* Message d'erreur : visible seulement s'il y en a un */}
        {erreur && <p className="mt-4 text-body-md text-rose-600 dark:text-rose-400">{erreur}</p>}

        <div className="mt-6 flex items-center justify-end gap-3">
          <Link
            to="/candidatures"
            className="h-10 px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-label-lg flex items-center hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Annuler
          </Link>
          {/* disabled={enCours} : le bouton est grisé pendant l'envoi */}
          <button
            type="submit"
            disabled={enCours}
            className="h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-label-lg"
          >
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  )
}