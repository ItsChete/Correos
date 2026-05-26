import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Servicios from '@/components/Servicios'
import Planes from '@/components/Planes'
import SobreMi from '@/components/SobreMi'
import Testimonios from '@/components/Testimonios'
import FAQ from '@/components/FAQ'
import Contacto from '@/components/Contacto'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <Planes />
        <SobreMi />
        <Testimonios />
        <FAQ />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
