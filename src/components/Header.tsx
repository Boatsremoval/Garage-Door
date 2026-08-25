import { PHONE } from '../data/content'
import { telHref } from '../lib/phone'

export default function Header() {
  return (
    <header className="border-b-4 border-brand bg-black">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="text-xl font-bold text-white">
          SoFlo <span className="text-brand">Garage Door</span>
        </span>
        <nav className="hidden gap-8 text-sm font-medium text-neutral-300 md:flex">
          <a href="#services" className="hover:text-brand">
            Services
          </a>
          <a href="#areas" className="hover:text-brand">
            Service Areas
          </a>
          <a href="#contact" className="hover:text-brand">
            Contact
          </a>
        </nav>
        <a
          href={telHref(PHONE)}
          className="rounded-md bg-brand px-4 py-2 text-sm font-bold text-black hover:bg-brand-dark"
        >
          Request Service
        </a>
      </div>
    </header>
  )
}
