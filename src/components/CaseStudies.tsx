import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, TrendingUp } from 'lucide-react'

const cases = [
  {
    id: 1,
    client: 'Global Logistics Corp',
    title: 'Redefining Supply Chain Resilience in a Volatile Market',
    category: 'Operations',
    stats: [
      { label: 'Efficiency Gain', value: '45%' },
      { label: 'Cost Reduction', value: '$12M' },
    ],
    image:
      '/photo-1586528116311-ad8dd3c8310d.avif',
  },
  {
    id: 2,
    client: 'FinTech Innovations',
    title: 'Scaling Digital Infrastructure for the Next Billion Users',
    category: 'Technology',
    stats: [
      { label: 'User Growth', value: '300%' },
      { label: 'Uptime', value: '99.99%' },
    ],
    image:
      '/photo-1551288049-bebda4e38f71.avif',
  },
  {
    id: 3,
    client: 'EcoEnergy Systems',
    title: 'Transforming Renewable Energy Distribution Networks',
    category: 'Sustainability',
    stats: [
      { label: 'Carbon Offset', value: '2.5M' },
      { label: 'Grid Efficiency', value: '92%' },
    ],
    image:
      '/photo-1473341304170-971dccb5ac1e.avif',
  },
]

export function CaseStudies() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const navigate = useNavigate()

  const handleCaseClick = (caseId: number) => {
    const caseUrls = {
      1: '/case-studies/global-logistics',
      2: '/case-studies/fintech',
      3: '/case-studies/ecoenergy'
    }
    navigate(caseUrls[caseId as keyof typeof caseUrls])
  }

  return (
    <section
      id="case-studies"
        className="py-16 sm:py-24 md:py-32 bg-navy text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="mb-12 sm:mb-16 lg:mb-20 border-b border-white/10 pb-8">
          <span className="text-gold font-medium tracking-[0.2em] uppercase text-xs block mb-3">
            Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white">
            Impact in Action
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-16 sm:gap-20 lg:gap-24">
          {cases.map((study, index) => (
            <article
              key={study.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => handleCaseClick(study.id)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-center">
                <div className="lg:col-span-7 overflow-hidden rounded-lg relative will-change-transform">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover transform-gpu transition-all duration-500 ease-out"
                      style={{
                        transform: hoveredIndex === index ? 'scale(1.04)' : 'scale(1)',
                      }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3 mb-4 sm:mb-5">
                    <span className="px-3 py-1 border border-white/20 text-[11px] tracking-widest uppercase text-white/80 rounded-full bg-white/5">
                      {study.category}
                    </span>
                    <span className="text-gold font-serif italic text-sm sm:text-base">
                      {study.client}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-6 leading-tight group-hover:text-gold transition-colors duration-200">
                    {study.title}
                  </h3>

                  <div className="grid grid-cols-2 gap-4 sm:gap-6 border-t border-white/10 pt-5 sm:pt-6">
                    {study.stats.map((stat, i) => (
                      <div key={i}>
                        <div className="flex items-baseline gap-1 mb-1">
                          <p className="text-2xl sm:text-3xl md:text-4xl font-light text-white">
                            {stat.value}
                          </p>
                          {i === 0 && (
                            <TrendingUp className="w-4 h-4 text-green-400 mb-1" />
                          )}
                        </div>
                        <p className="text-xs text-white/50 uppercase tracking-wider font-medium">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <span className="text-gold text-sm font-medium inline-flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
                      Read full case study <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
