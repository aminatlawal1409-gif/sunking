import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Durability from './components/Durability'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import DeliveryBooking from './components/DeliveryBooking'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-midnight-900 text-brand-50">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Durability />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <DeliveryBooking />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
