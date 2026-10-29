import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

// Page provisoire : on remplacera chacune par la vraie page de la maquette
function Page({ titre }) {
  return <h1 className="text-headline-lg text-slate-900 dark:text-white">{titre}</h1>
}

export default function App() {
  return (
    <Routes>
      {/* Toutes les routes imbriquées s'affichent dans le Layout (à la place de <Outlet />) */}
      <Route element={<Layout />}>
        <Route path="/" element={<Page titre="Tableau de bord" />} />
        <Route path="/candidatures" element={<Page titre="Candidatures" />} />
        <Route path="/offres" element={<Page titre="Offres" />} />
        <Route path="/lettres" element={<Page titre="Lettres IA" />} />
        <Route path="/profil" element={<Page titre="Mon profil" />} />
        <Route path="/parametres" element={<Page titre="Paramètres" />} />
      </Route>
    </Routes>
  )
}