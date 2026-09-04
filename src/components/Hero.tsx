import { PHONE } from '../data/content'
import { telHref } from '../lib/phone'

export default function Hero() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Garage Door Repair in <span className="text-brand">South Florida</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
          SoFlo Garage Door provides professional garage door repair, spring
          repair, opener repair, cable repair, and off-track door repair
          services across Broward, Miami-Dade, and Palm Beach Counties.
        </p>
        <a
          href={telHref(PHONE)}
          className="mt-8 inline-block rounded-md bg-brand px-6 py-3 font-bold text-black hover:bg-brand-dark"
        >
          Call {PHONE}
        </a>
      </div>
    </section>
  )
}
