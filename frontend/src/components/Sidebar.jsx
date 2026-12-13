import { NavLink, Link } from 'react-router-dom'
import { supprimerTokens } from '../api/auth'

// Les liens du menu. Pour en ajouter un, on ajoute simplement une ligne ici
const liens = [
  { chemin: '/', libelle: 'Tableau de bord', icone: 'grid_view' },
  { chemin: '/candidatures', libelle: 'Candidatures', icone: 'work_outline' },
  { chemin: '/offres', libelle: 'Offres', icone: 'travel_explore' },
  { chemin: '/lettres', libelle: 'Lettres IA', icone: 'auto_awesome', badge: 'IA' },
]

const styleCommun = 'flex items-center justify-between gap-space-sm px-3.5 py-2.5 rounded-xl text-sm transition-all'
const styleActif = 'bg-blue-50 dark:bg-blue-600/15 text-blue-600 dark:text-blue-400 font-semibold'
const styleInactif = 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100 font-medium'

// open : le menu est-il ouvert ?  onClose : fermer le menu  onNavigate : action après un clic sur un lien
export default function Sidebar({ open, onClose, onNavigate }) {
  return (
    <>
      {/* Fond sombre derrière le menu, sur mobile uniquement (lg:hidden). Un clic dessus ferme le menu */}
      {open && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-40 lg:hidden" onClick={onClose} />
      )}

      {/* Le menu glisse vers la gauche quand open vaut false, sur tous les écrans */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-white dark:bg-[#111827] border-r border-slate-200 dark:border-slate-800/80 z-50 flex flex-col justify-between shadow-xl transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80">
            {/* Le logo est un lien vers la page principale */}
            <Link to="/" onClick={onNavigate} className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600/10 dark:bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <span className="material-symbols-outlined text-[22px]">rocket_launch</span>
              </div>
              <div className="font-bold text-[17px] tracking-tight text-slate-900 dark:text-white">
                Candidatures<span className="text-blue-600 dark:text-blue-400">Tracker</span>
              </div>
            </Link>

            {/* Bouton de fermeture visible sur mobile uniquement : sur ordinateur, on utilise le hamburger */}
            <button
              className="lg:hidden p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={onClose}
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <nav className="px-space-sm py-space-md space-y-1.5">
            {/* .map() crée un lien pour chaque élément de la liste. "key" aide React à les distinguer */}
            {liens.map((lien) => (
              <NavLink
                key={lien.chemin}
                to={lien.chemin}
                end={lien.chemin === '/'}
                onClick={onNavigate}
                className={({ isActive }) => `${styleCommun} ${isActive ? styleActif : styleInactif}`}
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-space-sm min-w-0">
                      <span
                        className="material-symbols-outlined text-[20px]"
                        style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        {lien.icone}
                      </span>
                      <span className="truncate">{lien.libelle}</span>
                    </div>
                    {lien.badge && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300 border border-purple-500/30">
                        {lien.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bloc utilisateur en bas (nom en dur pour l'instant, il viendra du profil plus tard) */}
        <div className="p-3 m-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col gap-2">
          <div className="flex items-center gap-space-sm">
            <div className="w-9 h-9 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center ring-2 ring-blue-500/40 shrink-0">
              UF
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-xs text-slate-800 dark:text-slate-100 truncate">Ulrich Fedjo</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">Étudiant Développeur Web</div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-slate-200 dark:border-slate-700/50 text-slate-500 dark:text-slate-400 text-[11px]">
            <Link
              to="/parametres"
              onClick={onNavigate}
              className="hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[15px]">settings</span>Réglages
            </Link>
            <Link
              to="/connexion"
              onClick={() => {
                supprimerTokens() // on efface les jetons : la personne est déconnectée
                onNavigate()
              }}
              className="hover:text-red-600 dark:hover:text-red-400 flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[15px]">logout</span>Quitter
            </Link>
          </div>
        </div>
      </aside>
    </>
  )
}