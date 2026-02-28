import { Users, GraduationCap, HandHeart, Trophy } from 'lucide-react'
import { Link } from 'react-router'

const cards = [
  {
    icon: Users,
    title: 'Sponsors',
    description: "Plus d'ingénieurs, un meilleur Maroc",
    cta: 'Contact',
    href: '#contact',
    variant: 'light',
  },
  {
    icon: GraduationCap,
    title: 'Étudiants',
    description: "Obtenez de l'aide, enrichissez le Maroc",
    cta: 'Application',
    href: '/etudiants',
    variant: 'primary',
  },
  {
    icon: HandHeart,
    title: 'Sponsorisez',
    description: 'Changez la vie de futurs ingénieurs',
    cta: 'En savoir plus',
    href: '#contact',
    variant: 'image',
    bgImage: '/images/gallery-1.jpg',
  },
  {
    icon: Trophy,
    title: 'Concours',
    description: '26 centres CPGE, 157 élèves parrainés',
    cta: '6/7 ont réussi les oraux',
    href: '#stats',
    variant: 'light',
  },
]

export default function Options() {
  return (
    <section id="options" className="-mt-16 relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon
          const isImage = card.variant === 'image'
          const bg =
            card.variant === 'primary'
              ? 'bg-primary-400 text-white'
              : isImage
              ? 'relative overflow-hidden text-white'
              : card.variant === 'dark'
              ? 'bg-neutral-900 text-white'
              : 'bg-white text-neutral-800'
          const ctaStyle =
            card.variant === 'primary'
              ? 'bg-white text-primary-600 hover:bg-primary-50'
              : isImage || card.variant === 'dark'
              ? 'bg-primary-400 text-white hover:bg-primary-500'
              : 'bg-primary-400 text-white hover:bg-primary-500'

          return (
            <div
              key={card.title}
              className={`${bg} rounded-2xl p-6 lg:p-8 shadow-soft flex flex-col items-center text-center gap-4 transition-transform duration-200 hover:-translate-y-1`}
              style={isImage ? { backgroundImage: `url(${card.bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
            >
              {isImage && <div className="absolute inset-0 bg-black/50 rounded-2xl" />}
              <div className={`relative z-10 w-14 h-14 rounded-xl flex items-center justify-center ${
                card.variant === 'primary' ? 'bg-white/20' : isImage || card.variant === 'dark' ? 'bg-white/10' : 'bg-primary-50'
              }`}>
                <Icon className={`w-7 h-7 ${
                  card.variant === 'light' ? 'text-primary-500' : 'text-current'
                }`} />
              </div>
              <h3 className="relative z-10 text-lg font-bold">{card.title}</h3>
              <p className={`relative z-10 text-sm leading-relaxed ${
                card.variant === 'light' ? 'text-neutral-500' : 'text-current/70'
              }`}>
                {card.description}
              </p>
              {card.href.startsWith('/') ? (
                <Link
                  to={card.href}
                  className={`${ctaStyle} relative z-10 mt-auto inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold transition-colors`}
                >
                  {card.cta}
                </Link>
              ) : (
                <a
                  href={card.href}
                  className={`${ctaStyle} relative z-10 mt-auto inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold transition-colors`}
                >
                  {card.cta}
                </a>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
