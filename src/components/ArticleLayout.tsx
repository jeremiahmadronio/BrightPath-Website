import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Share2, Bookmark } from 'lucide-react'

interface ArticleLayoutProps {
  children: ReactNode
  showBookmark?: boolean
  showShare?: boolean
}

export function ArticleLayout({ children, showBookmark = true, showShare = true }: ArticleLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-navy/10 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-navy hover:text-gold transition-colors duration-200 text-sm sm:text-base"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="font-medium">Back to Home</span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-4">
            {showBookmark && (
              <button className="p-1.5 text-navy hover:text-gold transition-colors duration-200" aria-label="Bookmark">
                <Bookmark className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}
            {showShare && (
              <button className="p-1.5 text-navy hover:text-gold transition-colors duration-200" aria-label="Share">
                <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <article className="pt-20 sm:pt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
          {children}
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-navy text-white py-10 sm:py-12 mt-16 sm:mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm sm:text-lg mb-3 sm:mb-4">© 2025 BrightPath Consulting. All rights reserved.</p>
          <Link to="/" className="text-gold hover:text-gold/80 transition-colors duration-200">
            Return to Homepage
          </Link>
        </div>
      </footer>
    </div>
  )
}
