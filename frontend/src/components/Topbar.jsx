import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { supprimerTokens } from '../api/auth'

export default function Topbar({ sidebarOpen, onToggleMenu, dark, onToggleTheme }) {
  // État local : le menu de l'utilisateur est-il ouvert ou fermé ?
  const [menuOuvert, setMenuOuvert] = useState(false)
  // Référence vers le bloc du menu, pour savoir si un clic a eu lieu à l'intérieur ou à l'extérieur
  const menuRef = useRef(null)

  // Ferme le menu quand on clique ailleurs sur la page
  useEffect(() => {
    function fermerSiClicDehors(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOuvert(false)
      }
    }
    document.addEventListener('mousedown', fermerSiClicDehors)
    // Fonction de nettoyage : retire l'écouteur quand le composant disparaît
    return () => document.removeEventListener('mousedown', fermerSiClicDehors)
  }, [])

  const boutonIcone = 'p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
  const lienMenu = 'flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors'

  return (
    // Le bandeau ne laisse de la place au menu (lg:left-64) que si le menu est ouvert
    <header
      className={`fixed top-0 right-0 left-0 ${
        sidebarOpen ? 'lg:left-64' : ''
      } h-16 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 z-30 flex items-center justify-between px-4 lg:px-6 transition-[left] duration-300`}
    >
      <div className="flex items-center gap-3 flex-1">
        {/* Bouton hamburger : toujours visible, il ouvre ou ferme le menu */}
        <button className={boutonIcone} onClick={onToggleMenu} title="Ouvrir ou fermer le menu">
          <span className="material-symbols-outlined text-[22px]">menu</span>
        </button>

        <div className="relative max-w-md w-full hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
            search
          </span>
          <input
            type="search"
            placeholder="Rechercher une candidature, une entreprise..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className={boutonIcone} onClick={onToggleTheme} title="Basculer le thème clair / sombre">
          <span className="material-symbols-outlined text-[20px]">{dark ? 'light_mode' : 'dark_mode'}</span>
        </button>

        <button className={`relative ${boutonIcone}`} title="Notifications">
          <span className="material-symbols-outlined text-[20px]">notifications</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FB5607]"></span>
        </button>

        <div className="relative ml-1" ref={menuRef}>
          <button
            onClick={() => setMenuOuvert(!menuOuvert)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center ring-2 ring-blue-500/50">
              UF
            </div>
            <span className="hidden md:inline font-semibold text-xs text-slate-700 dark:text-slate-200">Ulrich</span>
            <span
              className={`material-symbols-outlined text-[16px] text-slate-500 dark:text-slate-400 hidden md:inline transition-transform duration-200 ${
                menuOuvert ? 'rotate-180' : ''
              }`}
            >
              expand_more
            </span>
          </button>

          {/* && : le menu n'est affiché que si menuOuvert vaut true */}
          {menuOuvert && (
            <div className="absolute right-0 top-full mt-2 w-64 py-2 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-700/80 rounded-xl shadow-xl z-50">
              <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-700/80">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">Ulrich Fedjo</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Étudiant Développeur Web</div>
              </div>
              <div className="py-1">
                <Link to="/profil" className={lienMenu} onClick={() => setMenuOuvert(false)}>
                  <span className="material-symbols-outlined text-[17px] text-slate-400">person</span>
                  <span>Mon profil</span>
                </Link>
                <Link to="/parametres" className={lienMenu} onClick={() => setMenuOuvert(false)}>
                  <span className="material-symbols-outlined text-[17px] text-slate-400">settings</span>
                  <span>Préférences &amp; Paramètres</span>
                </Link>
              </div>
              <div className="my-1 border-t border-slate-100 dark:border-slate-700/80"></div>
              <Link
                to="/connexion"
                onClick={supprimerTokens}
                className="flex items-center gap-2.5 px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
              >
                <span className="material-symbols-outlined text-[17px]">logout</span>
                <span>Déconnexion</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}