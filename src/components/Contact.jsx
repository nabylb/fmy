import { Phone, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Téléphone',
    lines: ['+05 37 77 09 18', '+06 61 61 96 62'],
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['fmycpge6@gmail.com'],
    href: 'mailto:fmycpge6@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Adresse',
    lines: ['Fondation Moulay Youssef', 'BP. 8910 Agdal - Rabat'],
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-primary-500 font-medium mb-2">Questions ou suggestions?</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
            Contactez-nous
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            {contactInfo.map((info) => {
              const Icon = info.icon
              return (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-1">{info.label}</h4>
                    {info.lines.map((line) =>
                      info.href ? (
                        <a
                          key={line}
                          href={info.href}
                          className="block text-neutral-500 hover:text-primary-500 transition-colors"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-neutral-500">
                          {line}
                        </p>
                      )
                    )}
                  </div>
                </div>
              )
            })}

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden h-48 border border-neutral-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.5!2d-6.8498!3d33.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda76c8b3a6a5c67%3A0x5c5c5c5c5c5c5c5c!2sLyc%C3%A9e%20Moulay%20Youssef!5e0!3m2!1sfr!2sma!4v1600000000000!5m2!1sfr!2sma"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location"
              />
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="h-full flex items-center justify-center rounded-2xl bg-primary-50 p-12 text-center">
                <div>
                  <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-7 h-7 text-primary-500" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    Message envoyé !
                  </h3>
                  <p className="text-neutral-500">
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-neutral-50 rounded-2xl p-8 lg:p-10 space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                      Nom
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Votre nom"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 focus:border-primary-400 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="votre@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 focus:border-primary-400 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-neutral-700 mb-2">
                    Sujet
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    placeholder="Sujet de votre message"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 focus:border-primary-400 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    placeholder="Votre message..."
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 focus:border-primary-400 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-primary-400 hover:bg-primary-500 text-white font-semibold px-8 py-3.5 rounded-full transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Envoyer
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
