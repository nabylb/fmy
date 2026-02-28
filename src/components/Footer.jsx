import { Heart, Facebook, ArrowUp } from 'lucide-react'
import { Link } from 'react-router'

const quickLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Coin Étudiants', href: '/etudiants' },
  { label: 'Documents', href: '/documents' },
  { label: 'Visa', href: '/visa' },
  { label: 'Actualités', href: '/actualites' },
]

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-1 mb-4">
              <span className="text-lg tracking-tight">
                <span className="font-normal">Fondation</span>{' '}
                <span className="font-bold text-primary-400">
                  M<Heart className="inline w-3.5 h-3.5 -mt-0.5 text-primary-400 fill-primary-400" />ulay Youssef
                </span>{' '}
                <span className="font-normal">CPGE</span>
              </span>
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              Fondation reconnue d'Utilité Publique, dédiée à aider les élèves pauvres
              et brillants des classes préparatoires aux grandes Écoles.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Liens Rapides</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-neutral-400 hover:text-primary-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Suivez-nous</h4>
            <div className="flex gap-3 mb-6">
              <a
                href="https://www.facebook.com/pages/Fondation-Moulay-Youssef-CPGE/556858857784498"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-400 hover:border-primary-400 hover:text-primary-400 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
            <p className="text-neutral-400 text-sm">
              fmycpge6@gmail.com<br />
              +05 37 77 09 18
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-sm">
            &copy; 2004-2026 Fondation Moulay Youssef CPGE. Tous droits réservés.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-500 hover:border-primary-400 hover:text-primary-400 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
