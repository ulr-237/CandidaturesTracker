import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  // Au départ : menu ouvert sur grand écran (1024 px et plus), fermé sur mobile
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth >= 1024)
  // Thème : sombre par défaut, sauf si l'utilisateur a choisi "clair" avant
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light')

  // À chaque changement de "dark" : on met à jour la classe sur <html> et on mémorise le choix
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  // Appelée quand on clique sur un lien du menu : on ne referme le menu que sur mobile,
  // sinon il se fermerait à chaque clic sur ordinateur
  function fermerSurMobile() {
    if (window.innerWidth < 1024) setSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b1324] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onNavigate={fermerSurMobile} />

      {/* Le contenu se décale de 16rem (la largeur du menu) uniquement si le menu est ouvert */}
      <div className={`flex flex-col min-h-screen transition-[padding] duration-300 ${sidebarOpen ? 'lg:pl-64' : ''}`}>
        <Topbar
          sidebarOpen={sidebarOpen}
          onToggleMenu={() => setSidebarOpen(!sidebarOpen)}
          dark={dark}
          onToggleTheme={() => setDark(!dark)}
        />
        <main className="flex-1 pt-20 px-4 pb-6 lg:px-6">
          {/* Outlet : l'emplacement où s'affiche la page choisie par l'adresse */}
          <Outlet />
        </main>
      </div>
    </div>
  )
}