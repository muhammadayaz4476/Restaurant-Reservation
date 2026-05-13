import About from '@/src/components/about'
import CTA from '@/src/components/cta'
import Footer from '@/src/components/footer'
import Gallery from '@/src/components/gallery'
import Hero from '@/src/components/hero'
import Menu from '@/src/components/menu'
import Navbar from '@/src/components/navbar'
import Reservation from '@/src/components/reservation'
import Testimonials from '@/src/components/testimonials'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Reservation />
      <Testimonials />
      <Gallery />
      <CTA />
      <Footer />
    </main>
  )
}
