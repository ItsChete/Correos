'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      className="relative flex flex-col items-center justify-center text-center px-4 pt-32 pb-24 min-h-screen"
      style={{ backgroundColor: '#085041' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="text-[32px] md:text-[52px] font-medium leading-tight text-white mb-4">
          Entrena, come bien
          <br />
          y transforma tu cuerpo
        </h1>
        <p className="text-lg md:text-xl mb-10" style={{ color: '#9FE1CB' }}>
          Entrenador personal presencial y online con orientación nutricional · Barcelona
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
          <button
            onClick={() => handleScroll('contacto')}
            className="text-white px-7 py-3 rounded-full font-medium transition-all duration-200 hover:opacity-90 hover:scale-[1.02] w-full sm:w-auto"
            style={{ backgroundColor: '#1D9E75' }}
            aria-label="Reservar sesión gratuita"
          >
            Reserva tu sesión gratuita
          </button>
          <button
            onClick={() => handleScroll('planes')}
            className="border border-white text-white px-7 py-3 rounded-full font-medium transition-all duration-200 hover:bg-white/10 w-full sm:w-auto"
            aria-label="Ver planes de entrenamiento"
          >
            Ver mis planes
          </button>
        </div>

        {/* Métricas */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {['+50 clientes transformados', 'TSAF Oficial', 'Barcelona + Online'].map((m) => (
            <span
              key={m}
              className="text-sm px-4 py-2 rounded-full font-medium"
              style={{ backgroundColor: 'rgba(0,0,0,0.25)', color: '#9FE1CB' }}
            >
              {m}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        onClick={() => handleScroll('servicios')}
        aria-label="Scroll hacia abajo"
      >
        <ChevronDown className="w-7 h-7" style={{ color: '#9FE1CB' }} />
      </motion.div>
    </section>
  )
}
