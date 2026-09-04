import { PHONE, serviceAreas, services } from '../data/content'

export default function Footer() {
  return (
    <footer id="contact" className="border-t-4 border-brand bg-black text-neutral-300">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-brand">
              SoFlo Garage Door
            </h3>
            <p className="mt-2 text-sm">
              Broward, Miami-Dade &amp; Palm Beach Counties, FL
            </p>
            <p className="mt-1 text-sm">{PHONE}</p>
          </div>
          <div>
            <h4 className="font-semibold text-brand">Services</h4>
            <ul className="mt-2 space-y-1 text-sm">
              {services.map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-brand">Service Areas</h4>
            <ul className="mt-2 space-y-1 text-sm">
              {serviceAreas.map((group) => (
                <li key={group.county}>{group.county}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-neutral-800 pt-6 text-xs text-neutral-500">
          © {new Date().getFullYear()} SoFlo Garage Door. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
