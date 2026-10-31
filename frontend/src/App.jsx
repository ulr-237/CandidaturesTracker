import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
// NOUVEAU : on importe la page qu'on vient de créer
import Candidatures from './pages/Candidatures'

// Page provisoire pour les pages qui n'existent pas encore
function Page({ titre }) {
  return <h1 className="text-headline-lg text-slate-900 dark:text-white">{titre}</h1>
}

export default function App() {
  return (
    <Routes>
      {/* Toutes ces routes s'affichent à l'intérieur du Layout (menu + bandeau) */}
      <Route element={<Layout />}>
        <Route path="/" element={<Page titre="Tableau de bord" />} />

        {/* NOUVEAU : la vraie page remplace la page provisoire */}
        <Route path="/candidatures" element={<Candidatures />} />
        {/* NOUVEAU : deux pages provisoires pour que les liens de la page fonctionnent */}
        <Route path="/candidatures/nouvelle" element={<Page titre="Nouvelle candidature" />} />
        {/* ":id" est une partie variable : /candidatures/3 et /candidatures/7 mènent ici */}
        <Route path="/candidatures/:id" element={<Page titre="Détail d'une candidature" />} />

        <Route path="/offres" element={<Page titre="Offres" />} />
        <Route path="/lettres" element={<Page titre="Lettres IA" />} />
        <Route path="/profil" element={<Page titre="Mon profil" />} />
        <Route path="/parametres" element={<Page titre="Paramètres" />} />
      </Route>
    </Routes>
  )
}