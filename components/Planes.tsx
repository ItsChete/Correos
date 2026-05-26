'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const planes = [
  {
    nombre: 'Básico',
    precio: '39€',
    periodo: '/mes',
    destacado: false,
    includes: [
      'Rutina mensual personalizada en app',
      'Check-in semanal por WhatsApp',
      'Ajuste del plan cada 4 semanas',
      'Acceso a la app de seguimiento',
    ],
    cta: 'Empezar',
    ctaVariant: 'outline',
  },
  {
    nombre: 'Seguimiento',
    precio: '79€',
    periodo: '/mes',
    destacado: true,
    badge: 'Más popular',
    includes: [
      'Todo lo del plan básico',
      'Guía de orientación nutricional personalizada',
      'Videollamada quincenal de revisión (30 min)',
      'Acceso directo por WhatsApp/Telegram',
      'Seguimiento de métricas y fotos de progreso',
    ],
    cta: 'Empezar ahora',
    ctaVariant: 'primary',
  },
  {
    nombre: 'VIP Total',
    precio: '149€',
    periodo: '/mes',
    destacado: false,
    includes: [
      'Todo lo del plan seguimiento',
      'Plan de alimentación completo (requiere TSD)',
      'Videollamada semanal de revisión (45 min)',
      'Prioridad de respuesta en 24h',
      'Análisis mensual de composición corporal',
    ],
    cta: 'Empezar',
    ctaVariant: 'outline',
  },
]

export default function Planes() {
  const handleContact = () => {
    const el = document.getElementById('contacto')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="planes" className="py-20 px-4" style={{ backgroundColor: '#f9fafb' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900">Planes digitales</h2>
          <p className="text-gray-500 mt-3 text-base md:text-lg">
            Todo lo que necesitas para transformarte, desde donde quieras
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {planes.map((plan, i) => (
            <motion.div
              key={plan.nombre}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative flex flex-col bg-white rounded-[12px] shadow-sm p-6"
              style={{
                border: plan.destacado ? '2px solid #1D9E75' : '1px solid #e5e7eb',
              }}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    className="text-xs font-medium px-4 py-1.5 rounded-full text-white whitespace-nowrap"
                    style={{ backgroundColor: '#1D9E75' }}
                  >
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6 pt-2">
                <h3 className="text-xl font-medium text-gray-900 mb-3">{plan.nombre}</h3>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-medium text-gray-900">{plan.precio}</span>
                  <span className="text-gray-500 mb-1">{plan.periodo}</span>
                </div>
              </div>

              <ul className="flex flex-col gap-3 flex-1 mb-6">
                {plan.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <Check
                      className="w-4 h-4 flex-shrink-0 mt-0.5"
                      style={{ color: '#1D9E75' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleContact}
                className="w-full py-3 rounded-full font-medium text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                style={
                  plan.ctaVariant === 'primary'
                    ? { backgroundColor: '#085041', color: '#fff' }
                    : { border: '1.5px solid #085041', color: '#085041', backgroundColor: 'transparent' }
                }
                aria-label={`${plan.cta} con plan ${plan.nombre}`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          Todos los planes incluyen acceso a la app móvil de seguimiento. Sin permanencia mínima.
        </motion.p>
      </div>
    </section>
  )
}
