import Header from '../components/Header'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Brands from '../components/Brands'
import ServiceAreaCities from '../components/ServiceAreaCities'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />
      <Hero />
      <Services />
      <Brands />
      <ServiceAreaCities />
      <Footer />
    </div>
  )
}
