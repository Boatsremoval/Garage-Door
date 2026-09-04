import { services } from '../data/content'
import ServiceIcon from './ServiceIcon'

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-center text-3xl font-bold text-black">
        OUR SERVICES
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.title}
            className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm"
          >
            <div className="flex aspect-square items-center justify-center border-b-4 border-brand bg-black">
              <ServiceIcon name={service.icon} className="h-16 w-16 text-brand" />
            </div>
            <div className="flex flex-col p-5">
              <h3 className="text-base font-semibold text-black">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-neutral-600">
                {service.description}
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block rounded-md border border-black px-4 py-2 text-center text-sm font-semibold text-black hover:bg-black hover:text-brand"
              >
                Learn More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
