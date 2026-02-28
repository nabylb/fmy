import { BookOpen, Home, Calendar } from 'lucide-react'

const services = [
  {
    icon: BookOpen,
    title: "ON SE BAT POUR L'ÉDUCATION",
    description:
      "Nous venons en aide aux élèves démunis, orphelins, et en situation familiale difficile des Classes Préparatoires de tous les Centres du Maroc. On paye leur pension, leurs frais de dossiers aux concours français, et leurs frais de voyage et séjour pendant la période de l'oral en France.",
  },
  {
    icon: Home,
    title: "LE BIEN-ÊTRE DES ÉTUDIANTS",
    description:
      "On participe aux frais de voyage et départ en France lors de leur réussite à intégrer une Grande École d'Ingénieurs Française. On veille à leur confort au sein de l'internat et on améliore les conditions de vie des élèves par la rénovation des internats.",
  },
  {
    icon: Calendar,
    title: "ON ENCOURAGE LES ÉTUDIANTS",
    description:
      "On organise des activités et manifestations parascolaires : voyages, rencontres, fêtes de fin de trimestre. On participe aux journées de concentration avant les concours et aux Forums. On encourage les meilleurs élèves des CPGE à travers tout le Maroc.",
  },
]

export default function Story() {
  return (
    <section id="story" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-primary-500 font-medium mb-2">Ce que nous faisons</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-6">
            Notre Histoire
          </h2>
          <p className="text-neutral-600 leading-relaxed">
            La Fondation Moulay Youssef a été créée pour aider les élèves pauvres et brillants des
            classes préparatoires aux grandes Écoles à terminer leurs études. Des élèves retiraient
            leurs dossiers d'inscription faute de moyens financiers pour payer les frais d'internat.
            La Fondation a commencé par le parrainage de 64 élèves sur 190 recensés dans les 12
            Centres du Maroc existants en 2004/2005.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group p-8 rounded-2xl border border-neutral-100 hover:border-primary-200 hover:shadow-soft transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mb-6 group-hover:bg-primary-100 transition-colors">
                  <Icon className="w-7 h-7 text-primary-500" />
                </div>
                <h3 className="text-base font-bold text-neutral-900 mb-4 tracking-wide">
                  {service.title}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
