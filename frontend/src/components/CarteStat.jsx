// Les props reçues : titre ("Total"), valeur (24), unite ("postes"),
export default function CarteStat({ titre, valeur, unite, icone, couleur }) {
  return (
    // Le cadre : fond blanc (foncé en mode sombre), bordure fine, coins arrondis, petite ombre
    <div className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl shadow-sm">
      <div className="flex items-center justify-between">
        <span className={`text-label-sm uppercase font-semibold ${couleur}`}>{titre}</span>
        {/* Avec Material Symbols, le texte de la balise (ex : "send") est le nom de l'icône */}
        <span className={`material-symbols-outlined text-[18px] ${couleur}`}>{icone}</span>
      </div>

      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-headline-md font-bold text-slate-900 dark:text-white">{valeur}</span>
        <span className="text-label-sm text-slate-500 dark:text-slate-400">{unite}</span>
      </div>
    </div>
  )
}