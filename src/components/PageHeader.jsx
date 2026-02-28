import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

export default function PageHeader({ title, breadcrumb }) {
  return (
    <section
      className="relative py-20 bg-cover bg-center"
      style={{ backgroundImage: 'url(/images/bg-events.jpg)' }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">{title}</h1>
        <div className="flex items-center gap-2 text-sm text-white/70">
          <Link to="/" className="hover:text-primary-400 transition-colors">
            Accueil
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-primary-400">{breadcrumb}</span>
        </div>
      </div>
    </section>
  )
}
