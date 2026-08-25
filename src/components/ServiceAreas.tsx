import { serviceAreas } from '../data/content'

export default function ServiceAreas() {
  return (
    <section id="areas" className="bg-black py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-white">
          Service Areas
        </h2>
        <p className="mt-2 text-center text-neutral-400">
          Proudly serving communities throughout Broward County
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 text-sm font-medium text-black sm:grid-cols-3 md:grid-cols-5">
          {serviceAreas.map((area) => (
            <li key={area} className="rounded-md bg-brand px-3 py-2 text-center">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
