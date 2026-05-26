'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { CheckCircle, Instagram, MessageCircle } from 'lucide-react'

const schema = z.object({
  nombre: z.string().min(2, 'El nombre es obligatorio'),
  email: z.string().email('El email no es válido'),
  telefono: z.string().optional(),
  objetivo: z.string().min(1, 'Selecciona un objetivo'),
  modalidad: z.string().min(1, 'Selecciona una modalidad'),
  mensaje: z.string().max(300, 'Máximo 300 caracteres').optional(),
})

type FormData = z.infer<typeof schema>

export default function Contacto() {
  const [enviado, setEnviado] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const mensajeValue = watch('mensaje') ?? ''

  // TODO: conectar a Formspree — reemplaza la URL con tu endpoint:
  // https://formspree.io/f/TU_ID
  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800))
    setEnviado(true)
  }

  return (
    <section id="contacto" className="py-20 px-4" style={{ backgroundColor: '#085041' }}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-3">
            ¿Listo para empezar?
          </h2>
          <p className="text-lg mb-10" style={{ color: '#9FE1CB' }}>
            Reserva tu sesión de valoración gratuita de 30 minutos. Sin compromiso.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white rounded-[16px] p-8 text-left max-w-[480px] mx-auto"
        >
          {enviado ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <CheckCircle className="w-14 h-14" style={{ color: '#1D9E75' }} />
              <h3 className="text-xl font-medium text-gray-900">¡Mensaje enviado!</h3>
              <p className="text-gray-500 text-sm">
                Te contactaré en menos de 24 horas para confirmar tu sesión gratuita.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
              {/* Nombre */}
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre completo <span className="text-red-500">*</span>
                </label>
                <input
                  id="nombre"
                  type="text"
                  placeholder="Tu nombre"
                  {...register('nombre')}
                  className="w-full border border-gray-200 rounded-[10px] px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition"
                  style={{ focusRingColor: '#1D9E75' } as React.CSSProperties}
                />
                {errors.nombre && (
                  <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  {...register('email')}
                  className="w-full border border-gray-200 rounded-[10px] px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Teléfono */}
              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">
                  Teléfono <span className="text-gray-400 font-normal">(opcional)</span>
                </label>
                <input
                  id="telefono"
                  type="tel"
                  placeholder="+34 600 000 000"
                  {...register('telefono')}
                  className="w-full border border-gray-200 rounded-[10px] px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition"
                />
              </div>

              {/* Objetivo */}
              <div>
                <label htmlFor="objetivo" className="block text-sm font-medium text-gray-700 mb-1">
                  Objetivo principal <span className="text-red-500">*</span>
                </label>
                <select
                  id="objetivo"
                  {...register('objetivo')}
                  className="w-full border border-gray-200 rounded-[10px] px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:border-transparent transition bg-white"
                >
                  <option value="">Selecciona tu objetivo</option>
                  <option value="perder-grasa">Perder grasa</option>
                  <option value="ganar-musculo">Ganar músculo</option>
                  <option value="tonificar">Tonificar</option>
                  <option value="salud">Mejorar mi salud</option>
                  <option value="evento">Prepararme para un evento</option>
                  <option value="otro">Otro</option>
                </select>
                {errors.objetivo && (
                  <p className="text-red-500 text-xs mt-1">{errors.objetivo.message}</p>
                )}
              </div>

              {/* Modalidad */}
              <div>
                <label
                  htmlFor="modalidad"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  ¿Cómo prefieres entrenar? <span className="text-red-500">*</span>
                </label>
                <select
                  id="modalidad"
                  {...register('modalidad')}
                  className="w-full border border-gray-200 rounded-[10px] px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:border-transparent transition bg-white"
                >
                  <option value="">Selecciona una modalidad</option>
                  <option value="presencial">Presencial en Barcelona</option>
                  <option value="online">Online (plan digital)</option>
                  <option value="ambos">Ambos</option>
                </select>
                {errors.modalidad && (
                  <p className="text-red-500 text-xs mt-1">{errors.modalidad.message}</p>
                )}
              </div>

              {/* Mensaje */}
              <div>
                <label
                  htmlFor="mensaje"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  ¿Algo más que quieras contarme?{' '}
                  <span className="text-gray-400 font-normal">(opcional)</span>
                </label>
                <textarea
                  id="mensaje"
                  rows={3}
                  maxLength={300}
                  placeholder="Cuéntame tu situación actual, tus horarios, cualquier lesión..."
                  {...register('mensaje')}
                  className="w-full border border-gray-200 rounded-[10px] px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition resize-none"
                />
                <p className="text-xs text-gray-400 text-right mt-1">
                  {mensajeValue.length}/300
                </p>
                {errors.mensaje && (
                  <p className="text-red-500 text-xs mt-1">{errors.mensaje.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full text-white font-medium text-sm transition-all duration-200 hover:opacity-90 disabled:opacity-60"
                style={{ backgroundColor: '#1D9E75' }}
                aria-label="Enviar formulario de contacto"
              >
                {isSubmitting ? 'Enviando...' : 'Reservar sesión gratuita'}
              </button>

              <div className="text-center pt-1">
                <p className="text-xs text-gray-400 mb-3">
                  También puedes escribirme directamente a Instagram o por WhatsApp
                </p>
                <div className="flex items-center justify-center gap-4">
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
