import { pillars } from '../data'
import { Hairline, Reveal, SectionEyebrow } from './Reveal'

function BlueprintLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full text-ink opacity-[0.06]"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <path d="M80 120 H420 V280 H180 V460 H520" />
        <path d="M180 280 V460" />
        <path d="M420 120 V210 H610" />
        <path d="M980 90 H1320 V250 H1100 V430 H1360" />
        <path d="M1100 250 V430" />
        <path d="M860 520 H1280" />
        <path d="M240 560 H700" />
        <circle cx="420" cy="280" r="3" />
        <circle cx="1100" cy="250" r="3" />
        <path d="M610 210 V340 H760 V470" />
        <path d="M760 340 H900" />
      </g>
    </svg>
  )
}

export function Pillars() {
  return (
    <section id="co-delame" className="relative overflow-hidden bg-travertine">
      <BlueprintLines />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
        <Reveal>
          <SectionEyebrow>Co děláme</SectionEyebrow>
          <h2 className="max-w-[14ch] font-display text-[40px] font-light leading-[0.96] tracking-[-0.03em] text-ink md:text-[58px]">
            Tři pilíře portfolia
          </h2>
        </Reveal>
        <Hairline className="mt-8 max-w-[120px]" />

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.08} className="border-t border-ink/10 pt-8">
              <p className="tabular text-[12px] tracking-[0.22em] text-brass">{pillar.index}</p>
              <h3 className="mt-5 font-display text-[28px] font-light leading-tight tracking-[-0.02em] text-ink">
                {pillar.title}
              </h3>
              <p className="mt-4 text-[15px] leading-7">{pillar.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
