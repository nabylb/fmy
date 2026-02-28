import { Newspaper, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

export default function News() {
  return (
    <section id="news" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Newspaper className="w-4 h-4" />
            Dernières Nouvelles
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
            Actualités
          </h2>
        </div>

        {/* Featured news */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-soft max-w-4xl mx-auto">
          <div className="md:flex">
            <div className="md:w-2/5">
              <img
                src="/images/centrale_casa.jpg"
                alt="École Centrale Casablanca"
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="md:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
              <p className="text-sm text-primary-500 font-medium mb-3">
                6 Novembre 2014, Rabat, Maroc
              </p>
              <h3 className="text-xl lg:text-2xl font-bold text-neutral-900 mb-4 leading-snug">
                Partenariat avec l'École Centrale de Casablanca
              </h3>
              <p className="text-neutral-600 leading-relaxed mb-6">
                L'École Centrale Casablanca et la Fondation Moulay Youssef CPGE ont établi un
                partenariat, afin de permettre aux étudiants issus de milieux modestes de bénéficier
                d'exonérations de frais de scolarité. L'École Centrale Casablanca pose en principe
                qu'aucun élève modeste et brillant ne peut être empêché d'accéder à l'École pour
                des raisons financières.
              </p>
              <Link
                to="/actualites"
                className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:text-primary-600 transition-colors group"
              >
                Lire l'article au complet
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
