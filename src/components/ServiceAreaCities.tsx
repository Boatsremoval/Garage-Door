import { serviceAreas } from '../data/content'
import ServiceMap from './ServiceMap'

export default function ServiceAreaCities() {
  return (
    <section id="areas" className="bg-black py-16 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold">
          Proudly Serving South Florida for 10+ Years
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-neutral-400">
          We provide garage door repair and installation throughout Broward,
          Miami-Dade, and Palm Beach Counties, including:
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            {serviceAreas.map((group) => (
              <div key={group.county}>
                <h3 className="font-semibold text-brand">{group.county}</h3>
                <ul className="mt-3 grid grid-cols-2 gap-3 text-sm font-medium text-black sm:grid-cols-3">
                  {group.cities.map((city) => (
                    <li
                      key={city}
                      className="rounded-md bg-brand px-3 py-2 text-center"
                    >
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="h-[360px] overflow-hidden rounded-lg border-4 border-brand">
            <ServiceMap />
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-neutral-500">
          Don't see your city listed? Give us a call — we likely still
          service your area.
        </p>
      </div>
    </section>
  )
}
