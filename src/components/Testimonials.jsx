import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    avatar: '/images/woman.jpg',
    quote:
      "Je veux encore une fois vous remercier de tous les efforts que vous avez fait. Vous étiez comme une seconde mère pour moi, vous m'avez encouragé lorsque personne ne l'a fait. Vous m'avez aidé et poussé vers l'avant jusqu'à ce que j'ai pu obtenir ma réussite.",
    name: 'Inhid Abdelhamid',
    role: 'Classes Préparatoires',
  },
  {
    avatar: '/images/man.jpg',
    quote:
      "MERCI. Merci pour m'avoir payé les frais des dossiers. Merci pour m'avoir pris en charge pour le Visa. Merci pour m'avoir aidé pour partir passer mes oraux. Vous avez été pour moi une aide indispensable qui me donne de l'envie et du courage pour aller le plus loin possible.",
    name: 'Anonyme',
    role: 'École Nationale Polytechnique',
  },
  {
    avatar: '/images/group.jpg',
    quote:
      "Votre soutien nous a été si précieux qu'il ne peut susciter en nous qu'un indicible sentiment de reconnaissance. Vous avez su en encourageant notre initiative, mettre en confiance une jeunesse désireuse d'aller de l'avant.",
    name: 'Le comité du forum',
    role: 'Classes Préparatoires aux Grandes Écoles',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % testimonials.length)
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)

  const t = testimonials[current]

  return (
    <section
      className="relative py-24 bg-cover bg-center"
      style={{ backgroundImage: 'url(/images/bg-clients.jpg)' }}
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <Quote className="w-10 h-10 text-primary-400 mx-auto mb-8 fill-primary-400/20" />

        <div className="min-h-[280px] flex flex-col items-center justify-center">
          <img
            src={t.avatar}
            alt={t.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-primary-400/30 mb-6"
          />
          <p className="text-white/90 text-lg leading-relaxed mb-8 max-w-2xl italic">
            "{t.quote}"
          </p>
          <h4 className="text-primary-400 font-bold text-lg">{t.name}</h4>
          <p className="text-neutral-400 text-sm">{t.role}</p>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-white/20 text-white/60 flex items-center justify-center hover:border-primary-400 hover:text-primary-400 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? 'bg-primary-400 w-6' : 'bg-white/30'
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-white/20 text-white/60 flex items-center justify-center hover:border-primary-400 hover:text-primary-400 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
