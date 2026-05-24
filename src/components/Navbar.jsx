import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Updates', href: '#updates' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-navy-950 text-white/80 text-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="mailto:info@banushali.com" className="flex items-center gap-2 hover:text-gold-400 transition-colors">
              <Mail size={14} />
              info@banushaliassociates.com
            </a>
            <a href="tel:+912212345678" className="flex items-center gap-2 hover:text-gold-400 transition-colors">
              <Phone size={14} />
              +91 22 1234 5678
            </a>
          </div>
          <div className="text-white/60">
            Mon - Sat: 10:00 AM - 7:00 PM
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-navy-900/5'
            : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-navy-800 to-navy-900 rounded-xl flex items-center justify-center shadow-lg shadow-navy-900/20 group-hover:shadow-navy-900/40 transition-shadow">
                <span className="text-gold-400 font-heading font-bold text-xl">B</span>
              </div>
              <div className="hidden sm:block">
                <div className="font-heading text-navy-900 font-bold text-lg leading-tight">Banushali</div>
                <div className="text-[11px] text-navy-500 tracking-[0.2em] uppercase">& Associates</div>
              </div>
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-navy-700 hover:text-navy-900 hover:bg-navy-50 rounded-lg transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://wa.me/912212345678?text=Hello%2C%20I%20need%20consultation%20regarding%20taxation%2Fcompliance%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-gradient-to-r from-navy-800 to-navy-900 text-white text-sm font-medium rounded-xl hover:from-navy-900 hover:to-navy-950 transition-all duration-200 shadow-lg shadow-navy-900/20 hover:shadow-navy-900/40"
              >
                Free Consultation
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-navy-700 hover:bg-navy-50 rounded-xl transition-colors"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-navy-100 bg-white overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-navy-700 hover:bg-navy-50 rounded-xl font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-3 border-t border-navy-100">
                  <a
                    href="https://wa.me/912212345678?text=Hello%2C%20I%20need%20consultation%20regarding%20taxation%2Fcompliance%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center px-5 py-3 bg-gradient-to-r from-navy-800 to-navy-900 text-white font-medium rounded-xl"
                  >
                    Free Consultation
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}
