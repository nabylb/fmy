import { Handshake } from 'lucide-react'

const partners = [
  { name: 'Fondation CDG', logo: '/images/partner-1.png', url: 'http://www.fondationcdg.ma/' },
  { name: 'Fondation OCP', logo: '/images/partner-2.png', url: 'http://www.ocpfoundation.org/' },
  { name: 'Lafarge', logo: '/images/partner-3.png', url: 'http://www.lafarge.com/' },
  { name: 'Lesieur Cristal', logo: '/images/partner-4.png', url: 'http://www.lesieur-cristal.ma/' },
  { name: 'Attijari Wafabank', logo: '/images/partner-5.png', url: 'http://www.attijariwafabank.com/' },
  { name: 'Royal Air Maroc', logo: '/images/partner-6.png', url: 'http://www.royalairmaroc.com/' },
  { name: 'Fondation Orient Occident', logo: '/images/partner-7.png', url: 'http://www.fondation.orient-occident.org/' },
  { name: 'Microsoft', logo: '/images/partner-8.png', url: 'http://www.microsoft.com/' },
  { name: 'Wincor Nixdorf', logo: '/images/partner-9.png', url: '#' },
  { name: 'Chronopost', logo: '/images/partner-10.png', url: 'http://www.chronopost.ma/' },
  { name: "McDonald's", logo: '/images/partner-11.png', url: 'http://www.mcdonalds.ma/' },
  { name: 'IGA', logo: '/images/partner-12.png', url: 'http://www.iga.ma/' },
  { name: 'Saham Assurance', logo: '/images/partner-13.png', url: 'http://www.sahamassurance.ma/' },
  { name: "L'Economiste", logo: '/images/partner-14.png', url: 'http://www.leconomiste.com/' },
  { name: 'Partner 15', logo: '/images/partner-15.png', url: '#' },
  { name: 'Partner 16', logo: '/images/partner-16.png', url: '#' },
  { name: 'Partner 17', logo: '/images/partner-17.png', url: '#' },
  { name: 'Partner 18', logo: '/images/partner-18.png', url: '#' },
]

export default function Partners() {
  return (
    <section id="partners" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Handshake className="w-4 h-4" />
            On vit grâce à
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
            Nos Partenaires
          </h2>
        </div>

        {/* Logo grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl p-6 flex items-center justify-center h-36 border border-neutral-100 hover:border-primary-200 hover:shadow-soft transition-all duration-200"
              title={partner.name}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-28 max-w-[80%] object-contain opacity-80 group-hover:opacity-100 transition-all duration-300"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
