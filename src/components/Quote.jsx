import { Heart } from 'lucide-react'

export default function Quote() {
  return (
    <section
      className="relative py-24 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: 'url(/images/bg-custom.jpg)' }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <Heart className="w-10 h-10 text-primary-400 mx-auto mb-8 fill-primary-400/30" />
        <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug">
          Nos{' '}
          <span className="text-primary-400">volontaires</span> n'ont pas
          nécessairement le{' '}
          <span className="text-primary-400">temps</span>; mais ils ont un
          grand{' '}
          <span className="text-primary-400">coeur</span>.
        </blockquote>
      </div>
    </section>
  )
}
