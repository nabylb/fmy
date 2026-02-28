import { FileText, Download, GraduationCap } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const concoursDocs = [
  {
    title: 'Note',
    description: "Note du Ministère de l'Éducation Nationale - Concours 2018",
    href: '/documents/NoteBourseMerite_18.pdf',
  },
  {
    title: 'Liste',
    description:
      "Liste des grandes écoles d'ingénieurs françaises éligibles à la bourse - 2018",
    href: '/documents/Ecoles eligibles2018.pdf',
  },
]

const otherDocs = [
  {
    title: 'Ambassade de France',
    description:
      "Bref état des lieux des Classes Préparatoires aux Grandes Écoles (CPGE) marocaines, des Centres de préparation à l'agrégation (CPA) et évolution des admis et des bourses dans les écoles d'ingénieurs françaises.",
    href: '/documents/Ambassade2France_CPGE-CPA-Concours.pdf',
  },
]

const schools = [
  { name: 'Arts et Métiers', logo: '/images/arts_et_metiers.jpg', href: '/documents/' },
  { name: 'Supaero', logo: '/images/supaero.jpg', href: '/documents/supaero.pdf' },
  { name: 'Supélec', logo: '/images/supelec.jpg', href: '/documents/supelec.pdf' },
  { name: 'Télécom ParisTech', logo: '/images/telecom_paritech.jpg', href: '/documents/telecomparisTech.pdf' },
  { name: 'Télécom Bretagne', logo: '/images/telecom_bretagne.jpg', href: '/documents/telecombretagne.pdf' },
  { name: 'Télécom SudParis', logo: '/images/telecom_sudparis.jpg', href: '/documents/telecomsudparis.pdf' },
  { name: 'Centrale Lille', logo: '/images/centrale_lille.jpg', href: '/documents/eclille.pdf' },
  { name: 'Centrale Lyon', logo: '/images/centrale_lyon.jpg', href: '/documents/eclyon.pdf' },
  { name: 'Centrale Marseille', logo: '/images/centrale_marseille.png', href: '/documents/ecm.pdf' },
  { name: 'Centrale Nantes', logo: '/images/centrale_nantes.jpg', href: '/documents/ecn.pdf' },
  { name: 'Centrale Paris', logo: '/images/centrale_paris.jpg', href: '/documents/ecp.pdf' },
  { name: 'Ponts ParisTech', logo: '/images/ponts_paristech.jpg', href: '/documents/Ponts_ParisTech.pdf' },
]

export default function Documents() {
  return (
    <>
      <PageHeader title="Documents Utiles" breadcrumb="Documents" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Concours Francais */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary-500" />
            Les Concours Français
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {concoursDocs.map((doc) => (
              <div
                key={doc.title}
                className="bg-white border border-neutral-200 rounded-2xl p-6 hover:border-primary-200 hover:shadow-soft transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6 text-primary-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-neutral-900 mb-2">{doc.title}</h3>
                    <p className="text-neutral-500 text-sm mb-4">{doc.description}</p>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-primary-400 hover:bg-primary-500 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      PDF
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Autres documents */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary-500" />
            Autres Documents
          </h2>
          {otherDocs.map((doc) => (
            <div
              key={doc.title}
              className="bg-white border border-neutral-200 rounded-2xl p-6 hover:border-primary-200 hover:shadow-soft transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-primary-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-neutral-900 mb-2">{doc.title}</h3>
                  <p className="text-neutral-500 text-sm mb-4">{doc.description}</p>
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary-400 hover:bg-primary-500 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    PDF
                  </a>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Plaquettes des Ecoles */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-primary-500" />
            Plaquettes des Écoles
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {schools.map((school) => (
              <a
                key={school.name}
                href={school.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-neutral-200 rounded-2xl p-5 flex flex-col items-center text-center hover:border-primary-200 hover:shadow-soft transition-all"
              >
                <img
                  src={school.logo}
                  alt={school.name}
                  className="w-full h-20 object-contain mb-4 group-hover:scale-105 transition-transform"
                />
                <span className="text-sm font-medium text-neutral-700 group-hover:text-primary-600 transition-colors">
                  {school.name}
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
