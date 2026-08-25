const PHONE = '(954) 000-0000'

const services = [
  {
    title: 'Garage Door Repair',
    description:
      'From broken springs and snapped cables to damaged panels and malfunctioning openers, we diagnose and fix the full range of garage door problems fast.',
  },
  {
    title: 'Spring Repair',
    description:
      'Torsion and extension springs bear the full weight of your door. A broken spring is unsafe to operate — our technicians replace springs quickly and correctly.',
  },
  {
    title: 'Opener Repair',
    description:
      'We service chain-drive, belt-drive, and screw-drive openers from all major manufacturers, getting your automatic door back in working order.',
  },
  {
    title: 'Cable Repair',
    description:
      "Florida's humid climate causes cables to fray and snap over time. We replace worn cables before they become a safety hazard.",
  },
  {
    title: 'Off-Track Repair',
    description:
      'A door that has jumped its track is a safety hazard and should not be forced. We realign or replace tracks so your door runs smoothly again.',
  },
]

const serviceAreas = [
  'Fort Lauderdale',
  'Hollywood',
  'Pompano Beach',
  'Coral Springs',
  'Sunrise',
  'Plantation',
  'Davie',
  'Weston',
  'Miramar',
  'Pembroke Pines',
  'Coconut Creek',
  'Margate',
  'Tamarac',
  'Deerfield Beach',
  'Lauderhill',
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold text-slate-900">
            SoFlo Garage Door
          </span>
          <nav className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="hover:text-slate-900">
              Services
            </a>
            <a href="#areas" className="hover:text-slate-900">
              Service Areas
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
          </nav>
          <a
            href={`tel:${PHONE.replace(/[^\d+]/g, '')}`}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Request Service
          </a>
        </div>
      </header>

      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Garage Door Repair in Broward County
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            SoFlo Garage Door provides professional garage door repair, spring
            repair, opener repair, cable repair, and off-track door repair
            services across Broward County, Florida.
          </p>
          <a
            href={`tel:${PHONE.replace(/[^\d+]/g, '')}`}
            className="mt-8 inline-block rounded-md bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700"
          >
            Call {PHONE}
          </a>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-slate-900">
          Our Services
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-lg border border-slate-200 p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="areas" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-slate-900">
            Service Areas
          </h2>
          <p className="mt-2 text-center text-slate-600">
            Proudly serving communities throughout Broward County
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-slate-700 sm:grid-cols-3 md:grid-cols-5">
            {serviceAreas.map((area) => (
              <li key={area} className="rounded-md bg-white px-3 py-2 text-center shadow-sm">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer id="contact" className="border-t border-slate-200 bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold text-white">
                SoFlo Garage Door
              </h3>
              <p className="mt-2 text-sm">Broward County, Florida</p>
              <p className="mt-1 text-sm">{PHONE}</p>
            </div>
            <div>
              <h4 className="font-semibold text-white">Services</h4>
              <ul className="mt-2 space-y-1 text-sm">
                {services.map((service) => (
                  <li key={service.title}>{service.title}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white">Service Areas</h4>
              <ul className="mt-2 grid grid-cols-2 gap-1 text-sm">
                {serviceAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-10 border-t border-slate-700 pt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} SoFlo Garage Door. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
