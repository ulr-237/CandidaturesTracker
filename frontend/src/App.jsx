import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import RouteProtegee from './components/RouteProtegee'
import Candidatures from './pages/Candidatures'
import FormulaireCandidature from './pages/FormulaireCandidature'
import Connexion from './pages/Connexion'
import Inscription from './pages/Inscription'
import Profil from './pages/Profil'

// Page provisoire pour les pages qui n'existent pas encore
function Page({ titre }) {
  return <h1 className="text-headline-lg text-slate-900 dark:text-white">{titre}</h1>
}

export default function App() {
  return (
    <Routes>
      {/* Pages publiques : accessibles sans être connecté */}
      <Route path="/connexion" element={<Connexion />} />
      <Route path="/inscription" element={<Inscription />} />

      {/* Pages privées : RouteProtegee vérifie d'abord la connexion, puis Layout ajoute le menu */}
      <Route element={<RouteProtegee />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Page titre="Tableau de bord" />} />
          <Route path="/candidatures" element={<Candidatures />} />
          <Route path="/candidatures/nouvelle" element={<FormulaireCandidature />} />
          <Route path="/candidatures/:id/modifier" element={<FormulaireCandidature />} />
          <Route path="/candidatures/:id" element={<Page titre="Détail d'une candidature" />} />
          <Route path="/offres" element={<Page titre="Offres" />} />
          <Route path="/lettres" element={<Page titre="Lettres IA" />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/parametres" element={<Page titre="Paramètres" />} />
        </Route>
      </Route>
    </Routes>
  )
}