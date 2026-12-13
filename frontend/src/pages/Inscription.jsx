import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { inscrire, connecter } from '../api/auth'

const styleLabel = 'block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2'
const styleChamp =
  'w-full h-12 pl-11 pr-4 rounded-xl bg-white dark:bg-[#070b12] border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3E93F3]/40 focus:border-[#3E93F3]'
const styleIcone =
  'material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px] pointer-events-none'

export default function Inscription() {
  const navigate = useNavigate()

  const [nomComplet, setNomComplet] = useState('')
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [erreur, setErreur] = useState('')
  const [enCours, setEnCours] = useState(false)

  async function envoyer(e) {
    e.preventDefault()
    setErreur('')

    // Vérifications faites par React AVANT d'appeler Django.
    // return arrête la fonction : rien n'est envoyé au serveur.
    if (motDePasse.length < 8) {
      setErreur('Le mot de passe doit contenir au moins 8 caractères.')
      return
    }
    if (motDePasse !== confirmation) {
      setErreur('Les deux mots de passe sont différents.')
      return
    }

    setEnCours(true)
    try {
      await inscrire(nomComplet, email, motDePasse) // crée le compte
      await connecter(email, motDePasse) // puis connecte directement
      navigate('/candidatures')
    } catch (err) {
      setErreur(err.message)
      setEnCours(false)
    }
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Crée ton compte</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Organise ta recherche d'alternance dès aujourd'hui.
      </p>

      <form onSubmit={envoyer} className="mt-8 space-y-4">
        <div>
          <label className={styleLabel}>Nom complet</label>
          <div className="relative">
            <span className={styleIcone}>person</span>
            <input className={styleChamp} type="text" value={nomComplet} onChange={(e) => setNomComplet(e.target.value)} placeholder="Ulrich Fedjo" required />
          </div>
        </div>

        <div>
          <label className={styleLabel}>Adresse e-mail</label>
          <div className="relative">
            <span className={styleIcone}>mail</span>
            <input className={styleChamp} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="exemple@domaine.fr" required />
          </div>
        </div>

        <div>
          <label className={styleLabel}>Mot de passe</label>
          <div className="relative">
            <span className={styleIcone}>lock</span>
            <input className={styleChamp} type="password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} placeholder="8 caractères minimum" required />
          </div>
        </div>

        <div>
          <label className={styleLabel}>Confirmation du mot de passe</label>
          <div className="relative">
            <span className={styleIcone}>lock</span>
            <input className={styleChamp} type="password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} placeholder="Retape ton mot de passe" required />
          </div>
        </div>

        {erreur && <p className="text-sm text-rose-600 dark:text-rose-400">{erreur}</p>}

        <button
          type="submit"
          disabled={enCours}
          className="w-full py-3.5 rounded-xl bg-[#3E93F3] hover:bg-[#2575dc] disabled:opacity-60 text-white font-bold text-sm"
        >
          Créer mon compte
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        Déjà un compte ?{' '}
        <Link to="/connexion" className="font-semibold text-[#3E93F3] hover:underline">
          Se connecter
        </Link>
      </p>
    </AuthLayout>
  )
}