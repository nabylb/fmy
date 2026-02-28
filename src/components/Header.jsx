import { useState, useEffect } from 'react'
import { Menu, X, Heart, Facebook } from 'lucide-react'
import { Link, useLocation } from 'react-router'

const navItems = [
  { label: 'Accueil', href: '/' },
  { label: 'Qui Sommes Nous?', href: '/#story' },
  { label: 'Nos Sponsors', href: '/#partners' },
  { label: 'Coin Étudiants', href: '/etudiants' },
  { label: 'Documents', href: '/documents' },
  { label: 'Visa', href: '/visa' },
  { label: 'Contact', href: '/#contact' },
]

function NavLink({ item, className, onClick }) {
  const location = useLocation()
  const isHashLink = item.href.includes('#')

  if (isHashLink) {
    const onHomePage = location.pathname === '/'
    if (onHomePage) {
      return (
        <a href={item.href.replace('/', '')} className={className} onClick={onClick}>
          {item.label}
        </a>
      )
    }
    return (
      <Link to={item.href} className={className} onClick={onClick}>
        {item.label}
      </Link>
    )
  }

  return (
    <Link to={item.href} className={className} onClick={onClick}>
      {item.label}
    </Link>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-soft' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-1 group">
              <span className="text-lg lg:text-xl tracking-tight text-neutral-900">
                <span className="font-normal">Fondation</span>{' '}
                <span className="font-bold text-primary-500">
                  M<Heart className="inline w-4 h-4 -mt-1 text-primary-400 fill-primary-400" />ulay Youssef
                </span>{' '}
                <span className="font-normal">CPGE</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  className="text-sm font-medium text-neutral-600 hover:text-primary-500 transition-colors duration-200"
                />
              ))}
              <a
                href="https://www.facebook.com/pages/Fondation-Moulay-Youssef-CPGE/556858857784498"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-primary-500 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </nav>

            <button
              className="lg:hidden p-2 text-neutral-600 hover:text-primary-500"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-neutral-100">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-neutral-700 hover:text-primary-500 py-2"
                />
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
