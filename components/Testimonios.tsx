'use client'

import { motion } from 'framer-motion'

// TODO: sustituir por testimonios reales de tus clientes
const testimonios = [
  {
    texto:
      'Perdí 12 kg en 4 meses con el plan digital. Por fin alguien que explica la nutrición de forma sencilla y sin obsesionarse con la báscula.',
    nombre: 'María L.',
    objetivo: 'Pérdida de peso',
    iniciales: 'ML',
    color: '#1D9E75',
  },
  {
    texto:
      'En 3 meses gané masa muscular que no había conseguido en años entrenando solo. Las sesiones presenciales cambiaron por completo mi técnica.',
    nombre: 'Jordi R.',
    objetivo: 'Ganancia muscular',
    iniciales: 'JR',
    color: '#185FA5',
  },
  {
    texto:
      'El seguimiento online es increíble. Me adapta la rutina cada semana según mi progreso y siempre responde rápido las dudas.',
    nombre: 'Ana P.',
    objetivo: 'Tonificación',
    iniciales: 'AP',
    color: '#854F0B',
  },
]

export default function Testimonios() {
  return (
    <section id="resultados" className="py-20 px-4" style={{ backgroundColor: '#f9fafb' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900">Resultados reales</h2>
          <p className="text-gray-500 mt-3 text-base md:text-lg">Lo que dicen mis clientes</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonios.map((t, i) => (
            <motion.div
              key={t.nombre}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white border border-gray-200 rounded-[12px] shadow-sm p-6 flex flex-col gap-4"
            >
              {/* Estrellas */}
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed flex-1">
                &ldquo;{t.texto}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.iniciales}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{t.nombre}</p>
                  <p className="text-xs text-gray-500">{t.objetivo}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
