import {
  ArrowUpRight,
  Linkedin,
  Twitter,
  Instagram,
  ArrowUp,
} from 'lucide-react'
import { useEffect, useState } from 'react'

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
  
  return (
    <footer id="contact" className="bg-navy text-white pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-10 sm:pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 mb-14 sm:mb-20 lg:mb-24">
          <div className="sm:col-span-2 lg:col-span-5">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="text-3xl sm:text-4xl font-serif font-bold tracking-tight mb-5 sm:mb-6 md:mb-8 block"
            >
              BrightPath<span className="text-gold">.</span>
            </a>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-md mb-6 sm:mb-8 md:mb-10 font-light text-balance">
              Strategic consulting that transforms complexity into competitive advantage. Proven methodologies. Measurable outcomes. Lasting partnerships.
            </p>
            <div className="flex gap-4 sm:gap-6">
              {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                <button
                  key={i}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-navy hover:bg-white hover:border-white transition-all duration-300 group"
                  aria-label={`Social media ${i + 1}`}
                >
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <h4 className="text-gold text-xs sm:text-sm font-bold tracking-widest uppercase mb-5 sm:mb-8">
              Sitemap
            </h4>
            <ul className="space-y-3 sm:space-y-4">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, '#services')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-2 inline-block duration-300"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#case-studies"
                  onClick={(e) => handleNavClick(e, '#case-studies')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-2 inline-block duration-300"
                >
                  Case Studies
                </a>
              </li>
              <li>
                <a
                  href="#insights"
                  onClick={(e) => handleNavClick(e, '#insights')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-2 inline-block duration-300"
                >
                  Insights
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  onClick={(e) => handleNavClick(e, '#testimonials')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-2 inline-block duration-300"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="text-white/70 hover:text-white transition-colors hover:translate-x-2 inline-block duration-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 min-w-0">
            <h4 className="text-gold text-xs sm:text-sm font-bold tracking-widest uppercase mb-5 sm:mb-8">
              Start Your Transformation
            </h4>
            <p className="text-white/70 mb-5 sm:mb-8 text-base sm:text-lg">
              Partner with strategists who deliver quantifiable results. Let's discuss your growth objectives.
            </p>
            <a
              href="mailto:hello@brightpath.com"
              className="text-xl sm:text-2xl lg:text-3xl font-serif hover:text-gold transition-colors inline-flex items-center group mb-8 sm:mb-12 break-all sm:break-normal"
            >
              hello@brightpath.com
              <ArrowUpRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </a>

            <div className="bg-white/5 p-5 sm:p-6 rounded-sm border border-white/10 backdrop-blur-sm">
              <h5 className="text-white font-serif text-lg mb-2">
                San Francisco HQ
              </h5>
              <p className="text-white/50 font-light text-sm sm:text-base">
                123 Market Street, Suite 400
                <br />
                San Francisco, CA 94103
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 sm:pt-12 border-t border-white/10 text-sm text-white/40 gap-6">
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
            <p className="text-xs sm:text-sm">
              &copy; {new Date().getFullYear()} BrightPath Consulting. All rights
              reserved.
            </p>
            <p className="text-white/30 text-xs">
              System created by <span className="text-gold/70 font-medium">Jeremiah Madronio</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
            <a href="#" className="hover:text-white transition-colors text-xs sm:text-sm">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors text-xs sm:text-sm">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-navy/90 hover:bg-gold text-white hover:text-navy shadow-2xl flex items-center justify-center transition-all duration-300 group backdrop-blur-sm border border-white/10 hover:border-gold z-[10000] animate-fade-in"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      )}
    </footer>
  )
}
