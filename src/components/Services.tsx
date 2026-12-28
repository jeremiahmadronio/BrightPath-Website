import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

interface Service {
  id: number
  title: string
  description: string
  image: string
  quote?: string
  align: 'left' | 'right'
}

const services: Service[] = [
  {
    id: 1,
    title: 'Strategic Consulting',
    description:
      'We partner with C-suite executives to identify high-impact opportunities and eliminate strategic blind spots. Our data-driven approach delivers actionable roadmaps that drive 3-5 year growth trajectories, optimize resource allocation, and increase market share.',
    image: '/photo-1552664730-d307ca884978.avif',
    quote:
      'True strategy is about making bold decisions that others avoid—turning constraints into competitive advantages.',
    align: 'left',
  },
  {
    id: 2,
    title: 'Digital Transformation',
    description:
      'Technology that scales with precision. We architect enterprise-grade digital infrastructures that reduce operational costs by 30-40%, accelerate time-to-market, and create frictionless customer experiences. Our solutions integrate seamlessly with your existing systems while future-proofing your operations.',
    image: '/photo-1519389950473-47ba0277781c.avif',
    align: 'right',
  },
  {
    id: 3,
    title: 'Innovation Labs',
    description:
      'Controlled experimentation that generates revenue. Our innovation framework combines design thinking with lean methodologies to rapidly test, validate, and scale new revenue streams. From concept to commercialization in 90 days—with built-in risk mitigation and measurable KPIs at every stage.',
    image: '/photo-1531482615713-2afd69097998.avif',
    align: 'left',
  },
]

function ServiceCard({
  service,
  index,
  onLearnMore,
}: {
  service: Service
  index: number
  onLearnMore: (serviceTitle: string) => void
}) {
  return (
    <div
      className={`flex flex-col ${service.align === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 sm:gap-10 lg:gap-16 items-center`}
    >
      <div className="w-full lg:w-3/5 group">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-sm border border-navy/5 will-change-transform">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transform-gpu group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div className="w-full lg:w-2/5">
        <div className="mb-5 sm:mb-6 border-b border-navy/10 pb-4 sm:pb-5">
          <span className="text-gold font-medium tracking-[0.2em] uppercase text-xs block mb-2">
            0{index + 1} / Service
          </span>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-navy">
            {service.title}
          </h3>
        </div>

        <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 md:mb-8 font-light">
          {service.description}
        </p>

        {service.quote && (
          <blockquote className="mb-6 md:mb-8 bg-warm-white p-5 rounded-lg border border-navy/10">
            <p className="font-serif italic text-base sm:text-lg text-navy leading-relaxed">
              "{service.quote}"
            </p>
          </blockquote>
        )}

        <button
          type="button"
          onClick={() => onLearnMore(service.title)}
          className="inline-flex items-center text-left text-navy font-medium hover:text-gold transition-colors duration-200 group text-base cursor-pointer bg-transparent border-0 p-0"
        >
          <span className="border-b border-navy/20 group-hover:border-gold pb-0.5 transition-colors duration-200">
            Learn more about {service.title}
          </span>
          <ArrowUpRight className="ml-1.5 w-4 h-4 flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
        </button>
      </div>
    </div>
  )
}

export function Services() {
  const navigate = useNavigate()
  
  const handleLearnMore = useCallback((serviceTitle: string) => {
    const serviceUrls: { [key: string]: string } = {
      'Strategic Consulting': '/services/strategic-consulting',
      'Digital Transformation': '/services/digital-transformation',
      'Innovation Labs': '/services/innovation-labs'
    }
    navigate(serviceUrls[serviceTitle])
  }, [navigate])

  return (
    <>
      <section
        id="services"
        className="py-16 sm:py-24 md:py-32 bg-white overflow-hidden relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
          <div className="mb-14 sm:mb-20 lg:mb-24 max-w-3xl">
            <span className="text-gold font-medium tracking-[0.2em] uppercase text-xs block mb-4">
              Our Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-navy leading-[1.15]">
              Crafting the architecture of{' '}
              <span className="italic text-green-600">sustainable growth</span>.
            </h2>
          </div>

          <div className="space-y-16 sm:space-y-24 lg:space-y-28">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                onLearnMore={handleLearnMore}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

// Demo Page
export default function SmoothPage() {
  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <Services />
    </div>
  )
}