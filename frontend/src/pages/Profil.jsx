import SectionCompetences from '../components/SectionCompetences'
import SectionFormations from '../components/SectionFormations'
import SectionExperiences from '../components/SectionExperiences'

export default function Profil() {
  return (
    <div className="pb-16 max-w-4xl">
      <h1 className="text-headline-lg text-slate-900 dark:text-white">Mon profil</h1>
      <p className="text-body-md text-slate-600 dark:text-slate-400 mt-1 mb-6">
        Ces informations servent à rédiger tes lettres de motivation. Plus elles sont précises, meilleures seront les lettres.
      </p>

      {/* Chaque section gère seule ses données et ses requêtes */}
      <SectionCompetences />
      <SectionFormations />
      <SectionExperiences />
    </div>
  )
}