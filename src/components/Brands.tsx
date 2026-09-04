import { brands } from '../data/content'

export default function Brands() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-black">
          WE INSTALL &amp; SERVICE ALL MAJOR BRANDS
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-neutral-600">
          Whatever door or opener you have, our technicians are trained and
          equipped to work on it.
        </p>
      </div>

      <div className="mt-10 overflow-hidden">
        <div className="flex w-max animate-[marquee_25s_linear_infinite] items-center gap-20 hover:[animation-play-state:paused]">
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex h-20 w-36 shrink-0 items-center justify-center md:h-24 md:w-44"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-h-full max-w-full object-contain"
                style={brand.scale ? { transform: `scale(${brand.scale})` } : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
