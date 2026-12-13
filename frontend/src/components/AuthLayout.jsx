import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

// "children" représente tout ce qu'on place ENTRE les balises <AuthLayout> et </AuthLayout>
// quand on l'utilise. Ici, ce sera le formulaire de chaque page.
export default function AuthLayout({ children }) {
  // Même gestion du thème sombre que dans Layout.jsx (même clé 'theme' dans localStorage)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light')
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#070B12] text-slate-900 dark:text-slate-100 transition-colors">
      <header className="w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#3E93F3] flex items-center justify-center text-white shadow-md">
            <span className="material-symbols-outlined text-[22px]">rocket_launch</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Candidatures<span className="font-black text-[#3E93F3]">Tracker</span>
          </span>
        </Link>
        <button
          onClick={() => setDark(!dark)}
          title="Changer de thème"
          className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200"
        >
          <span className="material-symbols-outlined text-[20px]">{dark ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 pb-10">
        {/* max-w-md : carte de largeur limitée. {children} : le contenu donné par la page */}
        <div className="w-full max-w-md bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800/80 rounded-3xl shadow-xl p-8 sm:p-10">
          {children}
        </div>
      </main>
    </div>
  )
}