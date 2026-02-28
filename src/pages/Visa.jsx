import { Plane, Download, FileText } from 'lucide-react'
import PageHeader from '../components/PageHeader'

export default function Visa() {
  return (
    <>
      <PageHeader title="Visa & Concours" breadcrumb="Visa" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl border border-neutral-200 p-8 lg:p-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center">
              <Plane className="w-7 h-7 text-primary-500" />
            </div>
            <h2 className="text-2xl font-bold text-neutral-900">
              Concours Français & Visa
            </h2>
          </div>

          <div className="prose prose-neutral max-w-none space-y-5 text-neutral-600 leading-relaxed">
            <p>
              Les concours français, Mines, Centrale, CCP, Polytechnique, ENS, offrent des
              opportunités importantes pour les élèves des Classes préparatoires aux Grandes Écoles.
              Tout élève de classes préparatoires peut présenter les concours français.
            </p>

            <p>
              Néanmoins, cela demande une certaine réflexion avant de s'y inscrire : coût,
              différentes préparations pédagogiques suivant les concours, durée des concours avec le
              concours national commun en finale au Maroc, information de son garant pour les visas
              avant l'inscription et préparation de documents administratifs au cours de l'année.
            </p>
          </div>

          <div className="mt-10 bg-neutral-50 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6 text-primary-500" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-semibold text-neutral-900 mb-1">
                Document d'information sur les concours
              </h3>
              <p className="text-neutral-500 text-sm">Par Mme F. Agoumi</p>
            </div>
            <a
              href="/documents/note_d_information_concours_2010.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-400 hover:bg-primary-500 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors"
            >
              <Download className="w-4 h-4" />
              Télécharger PDF
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
