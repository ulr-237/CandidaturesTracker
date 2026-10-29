import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  // Thème : sombre par défaut (comme la maquette), sauf si l'utilisateur a choisi "clair" avant
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light')

  // À chaque changement de "dark" : on met à jour la classe sur <html> et on mémorise le choix
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b1324] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64 flex flex-col min-h-screen">
        <Topbar onOpenMenu={() => setSidebarOpen(true)} dark={dark} onToggleTheme={() => setDark(!dark)} />
        <main className="flex-1 pt-20 px-4 pb-6 lg:px-6">
          {/* Outlet : l'emplacement où s'affiche la page choisie par l'adresse */}
          <Outlet />
        </main>
      </div>
    </div>
  )
}