import { Quote } from 'lucide-react'
const testimonials = [
  {
    id: 1,
    quote:
      "Working with BrightPath was a game-changer for our supply chain operations. They helped us reduce costs by 45% while improving delivery times. Their team's expertise and hands-on approach made the entire transformation process smooth and efficient.",
    author: 'Michael Rodriguez',
    role: 'COO, Global Logistics Corp',
    image:
      '/Screenshot 2026-12-28 185957.png',
    companyLogo: 'Global Logistics',
  },
  {
    id: 2,
    quote:
      'BrightPath helped us scale our infrastructure from 15 million to 60 million users without a hitch. Their cloud architecture expertise and strategic guidance were invaluable. We achieved 99.99% uptime and saved $18M annually in infrastructure costs.',
    author: 'Sarah Chen',
    role: 'CTO, FinTech Innovations',
    image:
      '/Screenshot 2026-12-28 190113.png',
    companyLogo: 'FinTech Innovations',
  },
]
export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 md:py-28 bg-warm-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-gold font-medium tracking-[0.2em] uppercase text-xs block mb-3">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-navy">
            Trusted by Visionaries
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="flex flex-col bg-white p-6 sm:p-8 lg:p-10 rounded-lg border border-navy/10 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <Quote className="w-7 h-7 text-gold/60 mb-5 flex-shrink-0" />

              <blockquote className="mb-8 flex-1">
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-light">
                  "{item.quote}"
                </p>
              </blockquote>

              <div className="flex items-center gap-4 border-t border-navy/10 pt-6 mt-auto">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-navy/10 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.author}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="min-w-0">
                  <cite className="not-italic font-semibold text-navy block text-base sm:text-lg leading-tight">
                    {item.author}
                  </cite>
                  <span className="text-xs text-charcoal/60 uppercase tracking-wider font-medium block mt-1">
                    {item.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
