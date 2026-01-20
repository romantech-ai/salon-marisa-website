'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-soft py-3'
          : 'bg-transparent py-5'
      )}
    >
      <nav className="container-wide flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="relative z-10">
          <div className="flex flex-col">
            <span className={cn(
              'text-xl sm:text-2xl font-display font-bold tracking-tight transition-colors duration-300',
              isScrolled ? 'text-primary-600' : 'text-white'
            )}>
              Marisa
            </span>
            <span className={cn(
              'text-[10px] sm:text-xs font-medium tracking-widest uppercase -mt-1 transition-colors duration-300',
              isScrolled ? 'text-gray-500' : 'text-white/70'
            )}>
              Belleza & Bienestar
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors link-underline',
                isScrolled
                  ? 'text-gray-600 hover:text-primary-600'
                  : 'text-white/90 hover:text-white'
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className={cn(
              'flex items-center gap-2 text-sm font-medium transition-colors',
              isScrolled ? 'text-gray-600 hover:text-primary-600' : 'text-white/90 hover:text-white'
            )}
          >
            <Phone className="w-4 h-4" />
            {SITE_CONFIG.phoneFormatted}
          </a>
          <a
            href="#contacto"
            className="btn btn-primary btn-sm"
          >
            Pedir Cita
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'lg:hidden relative z-10 p-2 -mr-2',
            isScrolled ? 'text-gray-900' : 'text-white'
          )}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white shadow-xl lg:hidden"
            >
              <div className="container-wide py-6 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-700 hover:text-primary-600 font-medium py-2 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <hr className="my-2" />
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-2 text-gray-700 font-medium py-2"
                >
                  <Phone className="w-4 h-4" />
                  {SITE_CONFIG.phoneFormatted}
                </a>
                <a
                  href="#contacto"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-primary w-full justify-center mt-2"
                >
                  Pedir Cita
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
