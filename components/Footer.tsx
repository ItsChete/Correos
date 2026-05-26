'use client'

import { Dumbbell, Instagram } from 'lucide-react'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Planes', href: '#planes' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{ backgroundColor: '#085041' }}>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          {/* Logo */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-white font-medium text-lg">
              <Dumbbell className="w-5 h-5" style={{ color: '#9FE1CB' }} />
              <span>Tu Nombre Fitness</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#9FE1CB' }}>
              Entrenador personal con titulación oficial TSAF.
              <br />
              Presencial en Barcelona · Online toda España.
            </p>
          </div>

          {/* Nav */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium uppercase tracking-wide mb-1" style={{ color: '#9FE1CB' }}>
              Navegación
            </p>
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm text-left transition-colors duration-150"
                style={{ color: 'rgba(255,255,255,0.75)' }}
                aria-label={`Ir a ${link.label}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Redes sociales */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase tracking-wide mb-1" style={{ color: '#9FE1CB' }}>
              Sígueme
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="flex items-center gap-2 text-sm transition-opacity hover:opacity-75"
                style={{ color: 'rgba(255,255,255,0.75)' }}
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              {/* TikTok icon — Lucide no tiene TikTok, usamos SVG inline */}
              <a
                href="#"
                className="flex items-center gap-2 text-sm transition-opacity hover:opacity-75"
                style={{ color: 'rgba(255,255,255,0.75)' }}
                aria-label="TikTok"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.85 4.85 0 01-1.03-.08z" />
                </svg>
                <span>TikTok</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
          <span>© 2025 Tu Nombre Fitness</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white/75 transition-colors">Aviso legal</a>
            <a href="#" className="hover:text-white/75 transition-colors">Política de privacidad</a>
            <a href="#" className="hover:text-white/75 transition-colors">Política de cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
