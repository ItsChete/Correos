'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    pregunta: '¿Dónde se hacen las sesiones presenciales?',
    respuesta:
      'Las sesiones presenciales se realizan en Barcelona: en tu domicilio, en parques y espacios al aire libre, o en sala alquilada. Me desplazo a tu zona siempre que sea posible.',
  },
  {
    pregunta: '¿Puedo empezar con el plan digital sin haber entrenado nunca?',
    respuesta:
      'Por supuesto. Los planes se diseñan desde cero según tu nivel actual, ya sea principiante absoluto o con experiencia previa. La sesión de valoración inicial gratuita es precisamente para conocer tu punto de partida.',
  },
  {
    pregunta: '¿Qué incluye exactamente la orientación nutricional?',
    respuesta:
      'La orientación nutricional incluye el cálculo de tus calorías y macronutrientes según tu objetivo, guías de distribución de comidas, recomendaciones de alimentos y suplementación deportiva básica. Para planes de alimentación clínicos completos (si tienes alguna patología), trabajo con Técnico Superior en Dietética.',
  },
  {
    pregunta: '¿Hay permanencia mínima en los planes digitales?',
    respuesta:
      'No. Puedes cancelar cuando quieras sin penalización. Eso sí, para ver resultados reales se recomienda un mínimo de 2 a 3 meses de compromiso.',
  },
  {
    pregunta: '¿Cómo funciona la sesión de valoración gratuita?',
    respuesta:
      'Es una videollamada o llamada de 30 minutos sin compromiso. Hablamos de tu objetivo, tu historial, tu disponibilidad y lo que te ha funcionado o no en el pasado. Al final te digo con honestidad si creo que puedo ayudarte y cómo.',
  },
  {
    pregunta: '¿Tienes titulación oficial para ejercer como entrenador personal?',
    respuesta:
      'Sí. Soy Técnico Superior en Acondicionamiento Físico (TSAF), el título oficial del Ministerio de Educación que habilita legalmente para ejercer como entrenador personal en toda España y la Unión Europea.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section id="faq" className="py-20 bg-white px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900">
            Preguntas frecuentes
          </h2>
        </motion.div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.pregunta}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="border border-gray-200 rounded-[12px] overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-left gap-4 hover:bg-gray-50 transition-colors duration-150"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
                aria-label={faq.pregunta}
              >
                <span className="text-gray-900 font-medium text-sm md:text-base">
                  {faq.pregunta}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
                      {faq.respuesta}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
