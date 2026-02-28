import { Clock, Building2, FolderOpen, Users } from 'lucide-react'

const stats = [
  {
    icon: Clock,
    value: '10+',
    label: 'années',
    description: "Depuis que nous nous sommes engagés à aider les élèves ingénieurs démunis.",
  },
  {
    icon: Building2,
    value: '18',
    label: 'sponsors',
    description:
      'Un grand merci à nos sponsors. Vous avez changé la vie de nombreux élèves démunis.',
  },
  {
    icon: FolderOpen,
    value: '2013',
    label: 'dossiers',
    description: 'Nous avons réussi à payer les frais de dossier de plusieurs élèves.',
  },
  {
    icon: Users,
    value: '250+',
    label: 'élèves',
    description:
      'Nous sommes fiers des élèves que nous avons sponsorisés depuis 2004. Bon courage !',
  },
]

export default function Stats() {
  return (
    <section id="stats" className="py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary-400/10 flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-8 h-8 text-primary-400" />
                </div>
                <div className="text-4xl lg:text-5xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-primary-400 font-semibold uppercase text-sm tracking-wider mb-3">
                  {stat.label}
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-xs mx-auto">
                  {stat.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
