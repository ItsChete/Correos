'use client'

import { useState, useEffect } from 'react'
import { Dumbbell, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Planes', href: '#planes' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)

      const sections = navLinks.map((l) => l.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-shadow duration-300"
      style={{ backgroundColor: '#085041', boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,0.15)' : 'none' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-white font-medium text-lg"
            aria-label="Ir al inicio"
          >
            <Dumbbell className="w-6 h-6" style={{ color: '#9FE1CB' }} />
            <span>Tu Nombre Fitness</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '')
              const isActive = activeSection === id
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm transition-colors duration-150"
                  style={{ color: isActive ? '#9FE1CB' : 'rgba(255,255,255,0.85)' }}
                  aria-label={`Ir a ${link.label}`}
                >
                  {link.label}
                </button>
              )
            })}
            <button
              onClick={() => handleNavClick('#contacto')}
              className="ml-2 text-sm text-white px-5 py-2 rounded-full transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: '#1D9E75' }}
              aria-label="Reservar sesión gratuita"
            >
              Sesión gratuita
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-white/10"
            style={{ backgroundColor: '#085041' }}
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left py-3 text-white/90 text-base border-b border-white/10 last:border-0"
                  aria-label={`Ir a ${link.label}`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('#contacto')}
                className="mt-3 text-white py-3 rounded-full text-center font-medium"
                style={{ backgroundColor: '#1D9E75' }}
                aria-label="Reservar sesión gratuita"
              >
                Sesión gratuita
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
