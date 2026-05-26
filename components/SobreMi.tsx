'use client'

import { motion } from 'framer-motion'
import { Dumbbell } from 'lucide-react'

const badges = ['TSAF Oficial', 'Barcelona', 'Online · Toda España', '+50 clientes']

export default function SobreMi() {
  const handleContact = () => {
    const el = document.getElementById('contacto')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="sobre-mi" className="py-20 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Foto placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center md:justify-start"
          >
            {/* Reemplaza este bloque por tu foto real: <Image src="/foto.jpg" alt="Tu nombre, entrenador personal" width={480} height={560} className="rounded-[16px] object-cover w-full max-w-sm md:max-w-full" /> */}
            <div
              className="w-full max-w-sm md:max-w-full aspect-[4/5] rounded-[16px] flex flex-col items-center justify-center gap-4"
              style={{ backgroundColor: '#E1F5EE' }}
            >
              <Dumbbell className="w-16 h-16" style={{ color: '#085041', opacity: 0.4 }} />
              <p className="text-sm text-center px-6" style={{ color: '#085041', opacity: 0.5 }}>
                Aquí irá tu foto
                <br />
                (ver comentario en el código)
              </p>
            </div>
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-5"
          >
            <p className="text-sm font-medium uppercase tracking-wide" style={{ color: '#1D9E75' }}>
              TSAF Oficial · Titulación Ministerio de Educación
            </p>

            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 leading-snug">
              Hola, soy [Tu Nombre]
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Soy Técnico Superior en Acondicionamiento Físico (TSAF), el título oficial que me
              habilita legalmente para ejercer como entrenador personal en toda España. Me
              especializo en ayudar a personas reales a mejorar su composición corporal, sus hábitos
              y su relación con el ejercicio y la alimentación.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Trabajo de forma presencial en Barcelona y online para toda España. Cada plan es
              completamente personalizado: no hay rutinas genéricas ni plantillas de copia-pega.
            </p>

            <div className="flex flex-wrap gap-2">
              {badges.map((b) => (
                <span
                  key={b}
                  className="text-sm px-4 py-1.5 rounded-full font-medium"
                  style={{ backgroundColor: '#E1F5EE', color: '#085041' }}
                >
                  {b}
                </span>
              ))}
            </div>

            <button
              onClick={handleContact}
              className="self-start text-white px-7 py-3 rounded-full font-medium transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
              style={{ backgroundColor: '#085041' }}
              aria-label="Reservar valoración gratuita"
            >
              Reserva tu valoración gratuita
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
