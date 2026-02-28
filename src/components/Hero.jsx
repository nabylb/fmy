import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react'

const slides = [
  {
    image: '/images/slide-3.jpg',
    title: 'Le futur du Maroc est entre les mains de sa jeunesse.',
    cta: 'Parrainer un Étudiant Ingénieur',
  },
  {
    image: '/images/slide-2.jpg',
    title: "On ne peut pas soutenir chaque étudiant, mais chacun peut soutenir un étudiant.",
    cta: 'Parrainer un Étudiant Ingénieur',
  },
  {
    image: '/images/slide-1.jpg',
    title: 'Bien éduquer les prochaines générations est le passeport pour le futur.',
    cta: 'Parrainer un Étudiant Ingénieur',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), [])
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), [])

  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [next])

  return (
    <section id="hero" className="relative h-[85vh] min-h-[550px] overflow-hidden bg-neutral-900">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-primary-400/20 backdrop-blur-sm border border-primary-400/30 rounded-full px-5 py-2 mb-8">
          <GraduationCap className="w-4 h-4 text-primary-300" />
          <span className="text-sm font-medium text-primary-200">Fondation reconnue d'Utilité Publique</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight tracking-tight">
          {slides[current].title}
        </h1>

        <a
          href="#contact"
          className="mt-10 inline-flex items-center gap-2 bg-primary-400 hover:bg-primary-500 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-primary-400/25"
        >
          {slides[current].cta}
        </a>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === current
                ? 'bg-primary-400 w-8'
                : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
