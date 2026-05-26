import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tu Nombre Fitness — Entrenador Personal en Barcelona | Planes Online',
  description:
    'Entrenador personal con titulación oficial TSAF. Sesiones presenciales en Barcelona y planes digitales de entrenamiento + nutrición para toda España. Primera sesión gratuita.',
  keywords:
    'entrenador personal Barcelona, planes de entrenamiento online, nutrición deportiva, TSAF, fitness Barcelona',
  openGraph: {
    title: 'Tu Nombre Fitness — Entrenador Personal',
    description:
      'Transforma tu cuerpo con entrenamiento personalizado y orientación nutricional.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
