import { services } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-center text-3xl font-bold text-black">
        Our Services
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-lg border border-neutral-200 border-l-4 border-l-brand bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-black">
              {service.title}
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
