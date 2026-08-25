import Header from '../components/Header'
import Hero from '../components/Hero'
import Services from '../components/Services'
import ServiceAreas from '../components/ServiceAreas'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />
      <Hero />
      <Services />
      <ServiceAreas />
      <Footer />
    </div>
  )
}
