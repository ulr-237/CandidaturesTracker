import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { connecter } from '../api/auth'

const styleLabel = 'block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2'
// Le champ est large (w-full), avec de la place à gauche (pl-11) pour l'icône
const styleChamp =
  'w-full h-12 pl-11 rounded-xl bg-white dark:bg-[#070b12] border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3E93F3]/40 focus:border-[#3E93F3]'
// Position d'une icône placée à l'intérieur d'un champ : à gauche, centrée verticalement
const styleIcone =
  'material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px] pointer-events-none'

export default function Connexion() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [voirMotDePasse, setVoirMotDePasse] = useState(false) // afficher le mot de passe en clair ?
  const [erreur, setErreur] = useState('')
  const [enCours, setEnCours] = useState(false)

  async function envoyer(e) {
    e.preventDefault() // empêche le rechargement de la page
    setErreur('')
    setEnCours(true)
    try {
      await connecter(email, motDePasse) // demande les jetons à Django et les range
      navigate('/candidatures') // connexion réussie : on va sur la liste
    } catch (err) {
      setErreur(err.message) // affiche le message ("E-mail ou mot de passe incorrect.")
      setEnCours(false)
    }
  }

  // Le champ mot de passe est de type "password" (points) ou "text" (en clair)
  let typeMotDePasse = 'password'
  if (voirMotDePasse) {
    typeMotDePasse = 'text'
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Bon retour parmi nous</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Connecte-toi pour retrouver toutes tes candidatures.
      </p>

      <form onSubmit={envoyer} className="mt-8 space-y-5">
        <div>
          <label className={styleLabel}>Adresse e-mail</label>
          <div className="relative">
            <span className={styleIcone}>mail</span>
            {/* type="text" et non "email" : ton compte administrateur a un nom d'utilisateur
                qui n'est pas une adresse e-mail, le navigateur le refuserait */}
            <input
              className={`${styleChamp} pr-4`}
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nom@exemple.com"
              required
            />
          </div>
        </div>

        <div>
          <label className={styleLabel}>Mot de passe</label>
          <div className="relative">
            <span className={styleIcone}>lock</span>
            <input
              className={`${styleChamp} pr-12`}
              type={typeMotDePasse}
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              placeholder="Entre ton mot de passe"
              required
            />
            {/* type="button" : sans ça, ce bouton enverrait le formulaire */}
            <button
              type="button"
              onClick={() => setVoirMotDePasse(!voirMotDePasse)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <span className="material-symbols-outlined text-[20px]">
                {voirMotDePasse ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
        </div>

        {erreur && <p className="text-sm text-rose-600 dark:text-rose-400">{erreur}</p>}

        <button
          type="submit"
          disabled={enCours}
          className="w-full py-3.5 rounded-xl bg-[#3E93F3] hover:bg-[#2575dc] disabled:opacity-60 text-white font-bold text-sm"
        >
          Se connecter
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        Pas encore de compte ?{' '}
        <Link to="/inscription" className="font-semibold text-[#3E93F3] hover:underline">
          Créer un compte
        </Link>
      </p>
    </AuthLayout>
  )
}