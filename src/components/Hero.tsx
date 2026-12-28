import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { ContactModal } from './ContactModal'

// Hero Component - Optimized for smooth performance
export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
    <section
      id="hero"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center bg-navy pt-24 pb-16 sm:py-28 md:py-32"
    >
      {/* Background Image - GPU Accelerated */}
      <div className="absolute inset-0 z-0 will-change-transform">
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/90 z-10 pointer-events-none" />
        <img
          src="/photo-1486406146926-c627a92ad1ab.avif"
          alt="Modern architecture"
          className="w-full h-full object-cover transform-gpu"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 text-center w-full">
        <p className="text-gold font-medium tracking-[0.2em] uppercase text-xs mb-6 sm:mb-8 animate-fade-in">
          Strategic Consulting & Innovation
        </p>

        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-5 sm:mb-6 md:mb-8 leading-[1.12] tracking-tight">
          Strategic Vision for <br className="hidden sm:block" />
          <span className="italic font-light text-white/90">
            Tomorrow's Leaders
          </span>
        </h1>

        <p className="text-sm sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8 md:mb-12 font-light leading-relaxed px-2 sm:px-4">
          Partnering with visionary organizations to architect growth, drive transformation, and unlock new possibilities in an evolving marketplace.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 px-2 sm:px-4 max-w-sm sm:max-w-none mx-auto">
          <a
            href="#services"
            className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gold text-navy font-semibold hover:bg-white transition-colors duration-200 rounded-sm text-sm sm:text-base"
          >
            <span className="font-medium tracking-wide">
              Discover Our Expertise
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              setIsModalOpen(true)
            }}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-white/10 backdrop-blur-sm border border-white/25 text-white hover:bg-white/20 transition-colors duration-200 rounded-sm cursor-pointer text-sm sm:text-base"
          >
            <span className="font-medium tracking-wide">Start a Conversation</span>
          </a>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center">
        <div className="w-px h-12 bg-white/20 overflow-hidden">
          <div className="w-full h-1/2 bg-gold animate-pulse" />
        </div>
      </div>
    </section>

    <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}