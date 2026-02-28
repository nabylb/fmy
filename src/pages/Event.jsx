import { Calendar, Facebook, Rss } from 'lucide-react'
import PageHeader from '../components/PageHeader'

export default function Event() {
  return (
    <>
      <PageHeader title="Actualités" breadcrumb="Actualités" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <article className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
          {/* Article header image */}
          <div className="aspect-video max-h-96 overflow-hidden">
            <img
              src="/images/centrale_casa.jpg"
              alt="École Centrale Casablanca"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 lg:p-12">
            {/* Date badge */}
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Calendar className="w-4 h-4" />
              6 Novembre 2014, Rabat, Maroc
            </div>

            <h1 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-8">
              Partenariat avec l'École Centrale de Casablanca
            </h1>

            <div className="prose prose-neutral max-w-none space-y-5 text-neutral-600 leading-relaxed">
              <p>
                L'École Centrale Casablanca et la Fondation Moulay Youssef CPGE ont établi un
                partenariat, afin de permettre aux étudiants issus de milieux modestes de bénéficier
                d'exonérations de frais de scolarité.
              </p>
              <p>
                En effet, l'École Centrale Casablanca pose en principe qu'aucun élève modeste et
                brillant ne peut être empêché d'accéder à l'École Centrale Casablanca pour des
                raisons financières, s'il a le niveau pour entrer à l'École.
              </p>
              <p>
                La Fondation Moulay Youssef CPGE, fondation reconnue d'Utilité Publique, dispose
                d'une longue expérience en matière d'aide financière et matérielle aux élèves de
                CPGE, méritants et issus de milieux modestes.
              </p>
              <p>
                Pour mettre ce principe en action, l'École et la Fondation vont mettre en place une
                Commission des Aides et Bourses, qui étudiera les demandes d'exonérations, et
                indiquera aux candidats le montant exact des frais de scolarité qu'ils paieraient
                dans le cas où ils réussiraient le concours d'admission à l'École.
              </p>
              <p>
                Les exonérations pourront porter sur 50% ou 90% du montant des frais de scolarité.
              </p>

              <h3 className="text-lg font-bold text-neutral-900 !mt-8">
                Critères retenus pour les exonérations :
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2.5 shrink-0" />
                  Boursiers de l'État Marocain
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2.5 shrink-0" />
                  Nationalité
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2.5 shrink-0" />
                  Situation de famille : orphelin, parent isolé, nombre de frères et sœurs
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2.5 shrink-0" />
                  Revenus de la famille
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2.5 shrink-0" />
                  Éloignement géographique de la famille
                </li>
              </ul>

              <p>
                La première commission se tiendra courant janvier 2015. Dès à présent, les étudiants
                de CPGE qui souhaitent faire une demande d'exonération peuvent télécharger le
                formulaire ci-joint, et renvoyer le formulaire rempli, accompagné des pièces
                justificatives à :
              </p>

              <div className="bg-neutral-50 rounded-xl p-6 not-prose">
                <p className="font-semibold text-neutral-900 mb-2">ÉCOLE CENTRALE CASABLANCA</p>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  Commission des Aides et Bourses<br />
                  Technopark,<br />
                  Route de Nouaceur, angle Rs 114 et CT 1029<br />
                  CASABLANCA - MAROC
                </p>
              </div>

              <p className="bg-amber-50 border border-amber-200 rounded-xl p-4 !mt-6">
                <strong className="text-amber-800">Attention:</strong>{' '}
                <span className="text-amber-700">
                  le partenariat avec la Fondation Moulay Youssef concerne exclusivement les
                  étudiants, marocains et étrangers, issus de CPGE.
                </span>
              </p>
            </div>

            {/* Share */}
            <div className="flex items-center gap-4 mt-10 pt-8 border-t border-neutral-100">
              <span className="text-sm font-medium text-neutral-500">Partager:</span>
              <a
                href="https://www.facebook.com/pages/Fondation-Moulay-Youssef-CPGE/556858857784498"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-400 hover:text-primary-500 hover:border-primary-300 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-400 hover:text-primary-500 hover:border-primary-300 transition-colors"
              >
                <Rss className="w-4 h-4" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </>
  )
}
