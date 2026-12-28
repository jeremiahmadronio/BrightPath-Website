import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ContactModal } from './ContactModal'

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  useEffect(() => {
    let ticking = false
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50)
          ticking = false
        })
        ticking = true
      }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])
  const navLinks = [
    {
      name: 'Services',
      href: '#services',
    },
    {
      name: 'Case Studies',
      href: '#case-studies',
    },
    {
      name: 'Insights',
      href: '#insights',
    },
    {
      name: 'Contact',
      href: '#contact',
    },
  ]
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setIsMobileMenuOpen(false)
    }
  }
  
  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 transition-all duration-200 ${isScrolled || isMobileMenuOpen ? 'bg-warm-white/95 backdrop-blur-sm py-3 sm:py-4 shadow-lg border-b border-navy/10' : 'bg-transparent py-4 sm:py-6'}`}
        style={{ zIndex: 12000 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0"
          >
            {/* BrightPath Logo - Simple Circular Path */}
            <svg 
              width="32" 
              height="32" 
              viewBox="0 0 32 32" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-105"
            >
              {/* Outer circle */}
              <circle 
                cx="16" 
                cy="16" 
                r="14" 
                stroke={isScrolled || isMobileMenuOpen ? "#2563eb" : "#3b82f6"}
                strokeWidth="3"
                fill="none"
              />
              
              {/* Inner accent circle with gap (path effect) */}
              <circle 
                cx="16" 
                cy="16" 
                r="9" 
                stroke={isScrolled || isMobileMenuOpen ? "#0ea5e9" : "#06b6d4"}
                strokeWidth="3"
                fill="none"
                strokeDasharray="28 8"
                strokeLinecap="round"
              />
              
              {/* Center dot */}
              <circle 
                cx="16" 
                cy="16" 
                r="3" 
                fill={isScrolled || isMobileMenuOpen ? "#2563eb" : "#3b82f6"}
              />
            </svg>
            
            {/* Brand Text */}
            <div className={`text-xl sm:text-2xl font-serif font-bold tracking-tight transition-colors duration-300 relative ${isScrolled || isMobileMenuOpen ? 'text-navy' : 'text-white'}`}>
              BrightPath<span className="text-gold">.</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
            </div>
          </a>

          {/* Desktop & Tablet Menu */}
          <div className="hidden md:flex items-center md:space-x-6 lg:space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-300 hover:text-gold group ${isScrolled ? 'text-charcoal' : 'text-white/90'}`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-2 left-1/2 w-1 h-1 rounded-full bg-gold transform -translate-x-1/2 transition-all duration-300 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100`}
                />
              </a>
            ))}

            <button
              onClick={() => setIsContactModalOpen(true)}
              className={`px-4 lg:px-6 py-2 lg:py-2.5 rounded-sm font-medium text-sm whitespace-nowrap transition-all duration-300 border ${isScrolled ? 'border-navy text-navy hover:bg-navy hover:text-white' : 'border-white/30 text-white hover:bg-white hover:text-navy'}`}
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 relative z-50 -mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="text-navy w-6 h-6" />
            ) : (
              <Menu
                className={`w-6 h-6 ${isScrolled ? 'text-navy' : 'text-white'}`}
              />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white md:hidden animate-slide-in overflow-y-auto" style={{ zIndex: 11999 }}>
          <div className="flex flex-col items-center justify-center min-h-full gap-6 sm:gap-8 px-6 pt-20 pb-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-2xl sm:text-3xl font-serif text-navy hover:text-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                setIsContactModalOpen(true)
                setIsMobileMenuOpen(false)
              }}
              className="mt-4 w-full max-w-xs px-8 py-3.5 bg-navy text-white rounded-sm hover:bg-gold transition-colors font-medium"
            >
              Get Started
            </button>
          </div>
        </div>
      )}

      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </>
  )
}
