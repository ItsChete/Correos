'use client'

import { motion } from 'framer-motion'
import { UserCheck, Smartphone, Users } from 'lucide-react'

const servicios = [
  {
    icon: UserCheck,
    titulo: 'Entrenamiento presencial',
    descripcion:
      'Sesiones individuales o en grupo reducido en Barcelona. En tu domicilio, en parques o en sala.',
    precio: 'Desde 40€/sesión',
    badge: 'Barcelona',
  },
  {
    icon: Smartphone,
    titulo: 'Plan digital online',
    descripcion:
      'Rutina personalizada + seguimiento semanal + orientación nutricional. Desde cualquier lugar de España.',
    precio: 'Desde 39€/mes',
    badge: 'Online · Toda España',
  },
  {
    icon: Users,
    titulo: 'Entrenamiento semiprivado',
    descripcion:
      'Grupos de 2 a 4 personas. Más económico, misma atención personalizada. Ideal para parejas o amigos.',
    precio: 'Desde 25€/persona',
    badge: 'Barcelona',
  },
]

export default function Servicios() {
  return (
    <section id="servicios" className="py-20 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900">
            ¿Cómo puedo ayudarte?
          </h2>
          <p className="text-gray-500 mt-3 text-base md:text-lg">
            Elige el formato que mejor encaja con tu vida
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {servicios.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.titulo}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white border border-gray-200 rounded-[12px] shadow-sm p-6 flex flex-col gap-4"
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#E1F5EE' }}
                >
                  <Icon className="w-5 h-5" style={{ color: '#085041' }} />
                </div>

                <div>
                  <span
                    className="text-xs font-medium px-3 py-1 rounded-full"
                    style={{ backgroundColor: '#E1F5EE', color: '#085041' }}
                  >
                    {s.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{s.titulo}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.descripcion}</p>
                </div>

                <p className="text-base font-medium mt-auto" style={{ color: '#085041' }}>
                  {s.precio}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
