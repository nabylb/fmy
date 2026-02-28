import {
  AlertTriangle,
  FileText,
  Download,
  CheckCircle,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'

const criteria = [
  'Être démuni pauvre.',
  'Les parents ne travaillent pas ou ont un salaire insuffisant.',
  'Être orphelin.',
  'Si les parents sont en situation financière difficile (la Fondation étudiera le dossier).',
  'Être excellent dans ses études.',
  'Avoir de bonnes notes sur les bulletins pour le suivi.',
  'Avoir le dossier de parrainage bien complet.',
  'Envoyer son bulletin à chaque fin de trimestre.',
]

const mainDocs = [
  {
    title: 'Fiche de renseignement',
    files: [
      { label: 'PDF', href: '/documents/fiche_de_renseignement_pdf.pdf' },
      { label: 'DOC', href: '/documents/fiche_de_renseignement_doc.doc' },
    ],
  },
  {
    title: "Déclaration sur l'honneur",
    files: [
      { label: 'PDF', href: '/documents/declaration_sur_l_honneur_pdf.pdf' },
      { label: 'DOC', href: '/documents/declaration_sur_l_honneur_doc.doc' },
    ],
  },
  {
    title: "Attestation sur l'honneur",
    files: [
      { label: 'PDF', href: '/documents/attestation_sur_l_honneur_pdf.pdf' },
      { label: 'DOC', href: '/documents/attestation_sur_l_honneur_doc.doc' },
    ],
  },
]

const centraleDocs = [
  {
    title: 'Fiche de renseignement',
    files: [
      { label: 'PDF', href: '/documents/fdrecc.pdf' },
      { label: 'DOCX', href: '/documents/fdrecc.docx' },
    ],
  },
]

const dossierItems = [
  'Fiche de renseignement bien remplie avec photo et nom du Centre CPGE',
  "Lettre demande d'aide",
  'Copie CIN',
  "Déclaration sur l'honneur",
  "Attestation sur l'honneur",
  'Copie du baccalauréat',
  '3 bulletins de SUP et 1 de SPÉ',
  'Attestation de salaire des parents',
  'Déclaration des impôts',
  'Attestation de décès (si applicable)',
  'Acte de divorce (si applicable)',
  'Fiche de renseignement à faire signer par le Centre',
]

const galleryImages = [
  '/images/gallery-1.jpg',
  '/images/gallery-2.jpg',
  '/images/gallery-3.jpg',
  '/images/gallery-4.jpg',
  '/images/gallery-5.jpg',
  '/images/gallery-6.jpg',
]

export default function Etudiants() {
  return (
    <>
      <PageHeader title="Le Coin Étudiants" breadcrumb="Étudiants" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Alert */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-amber-800">
            <span className="font-semibold">Important :</span> Dernier délai pour le dépôt des
            dossiers de parrainage qui seront complets et signés par l'Administration :{' '}
            <strong>30 Décembre 2018</strong> à l'adresse postale de la fondation qui est sur le
            site.
          </p>
        </div>

        {/* Criteria */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-primary-500" />
            Les critères du parrainage
          </h2>
          <div className="bg-neutral-50 rounded-2xl p-6 sm:p-8">
            <ul className="space-y-3">
              {criteria.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-neutral-700">
                  <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Download: main docs */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
            <Download className="w-6 h-6 text-primary-500" />
            Documents à télécharger pour le dossier
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {mainDocs.map((doc) => (
              <div
                key={doc.title}
                className="bg-white border border-neutral-200 rounded-2xl p-6 text-center hover:border-primary-200 hover:shadow-soft transition-all"
              >
                <FileText className="w-10 h-10 text-primary-400 mx-auto mb-4" />
                <h3 className="font-semibold text-neutral-900 mb-4">{doc.title}</h3>
                <div className="flex items-center justify-center gap-3">
                  {doc.files.map((f) => (
                    <a
                      key={f.label}
                      href={f.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary-400 hover:bg-primary-500 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
                    >
                      {f.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Download: Centrale Casablanca */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
            <Download className="w-6 h-6 text-primary-500" />
            Documents pour l'École Centrale de Casablanca
          </h2>
          <div className="max-w-sm">
            {centraleDocs.map((doc) => (
              <div
                key={doc.title}
                className="bg-white border border-neutral-200 rounded-2xl p-6 text-center hover:border-primary-200 hover:shadow-soft transition-all"
              >
                <FileText className="w-10 h-10 text-primary-400 mx-auto mb-4" />
                <h3 className="font-semibold text-neutral-900 mb-4">{doc.title}</h3>
                <div className="flex items-center justify-center gap-3">
                  {doc.files.map((f) => (
                    <a
                      key={f.label}
                      href={f.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary-400 hover:bg-primary-500 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
                    >
                      {f.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Constitution du dossier */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary-500" />
            Constitution du dossier
          </h2>
          <div className="bg-neutral-50 rounded-2xl p-6 sm:p-8">
            <ul className="space-y-3">
              {dossierItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-neutral-700">
                  <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Send dossier contact */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">
            Envoyez-nous le dossier bien complet
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 bg-neutral-50 rounded-xl p-5">
              <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <p className="font-medium text-neutral-900 mb-1">Email</p>
                <a href="mailto:fmycpge6@gmail.com" className="text-primary-500 hover:text-primary-600 transition-colors">
                  fmycpge6@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-neutral-50 rounded-xl p-5">
              <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <p className="font-medium text-neutral-900 mb-1">Adresse</p>
                <p className="text-neutral-600">Fondation Moulay Youssef<br />BP. 8910 Agdal - Rabat</p>
              </div>
            </div>
          </div>
        </section>

        {/* Status inquiry */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">
            Renseignez-vous à propos du statut d'un dossier
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 bg-neutral-50 rounded-xl p-5">
              <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <p className="font-medium text-neutral-900 mb-1">Téléphone</p>
                <p className="text-neutral-600">+05 37 77 09 18</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-neutral-50 rounded-xl p-5">
              <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <p className="font-medium text-neutral-900 mb-1">Mobile</p>
                <p className="text-neutral-600">+06 61 61 96 62</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-neutral-50 rounded-xl p-5">
              <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <p className="font-medium text-neutral-900 mb-1">Email</p>
                <a href="mailto:fmycpge6@gmail.com" className="text-primary-500 hover:text-primary-600 transition-colors">
                  fmycpge6@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {galleryImages.map((src, i) => (
              <div key={i} className="aspect-video rounded-xl overflow-hidden">
                <img src={src} alt={`Événement ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
