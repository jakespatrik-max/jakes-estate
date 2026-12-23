import { Hairline, Reveal, SectionEyebrow } from './Reveal'

export function About() {
  return (
    <section id="o-nas" className="bg-limestone">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-16">
        <div>
          <Reveal>
            <SectionEyebrow>O nás</SectionEyebrow>
            <h2 className="max-w-[12ch] font-display text-[42px] font-light leading-[0.95] tracking-[-0.03em] text-ink md:text-[64px]">
              JAKES.ESTATE
            </h2>
          </Reveal>
          <Hairline className="mt-8 max-w-[120px]" />
          <Reveal delay={0.08} className="mt-8 max-w-2xl space-y-6 text-[16px] leading-8">
            <p>
              Budujeme portfolio, které má obstát i v horších tržních podmínkách. Nezakládáme ho na
              krátkodobé spekulaci, ale na reálně přidané hodnotě: kvalitním návrhu, lepší dispozici,
              efektivní rekonstrukci a výběru lokalit s dlouhodobou poptávkou.
            </p>
            <p>
              Aktuální portfolio přesahuje 150 milionů korun. Cílem pro rok 2027 je portfolio
              přesahující 300 milionů korun. Každý projekt musí mít jasnou ekonomiku, právní
              strukturu, technické řešení a výstupní strategii.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-12 border-l border-brass/70 pl-6">
            <blockquote className="font-display text-[26px] font-light italic leading-snug tracking-[-0.02em] text-ink md:text-[32px]">
              „Dlouhodobá hodnota, ochrana kapitálu a kontrola nad projektem. Výnos má být důsledkem
              dobře odvedené práce, ne náhodou trhu.“
            </blockquote>
            <p className="mt-5 text-[13px] tracking-[0.04em] text-muted">
              Ing. arch. Ing. Patrik Jakeš, MBA
            </p>
            <p className="mt-1 max-w-full text-[11px] uppercase leading-5 tracking-[0.12em] text-brass md:text-[12px] md:tracking-[0.16em]">
              Architekt · Investor · Developer · Jakes.Estate s.r.o.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:pt-10">
          <figure className="relative">
            <div className="absolute -left-3 -top-3 h-16 w-16 border-l border-t border-brass/70" />
            <div className="absolute -bottom-3 -right-3 h-16 w-16 border-b border-r border-brass/70" />
            <div className="overflow-hidden bg-travertine">
              <img
                src="/img/patrik-portrait.jpg"
                alt="Ing. arch. Ing. Patrik Jakeš, MBA"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-5 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-[22px] text-ink">Patrik Jakeš</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.16em] text-muted">Zakladatel</p>
              </div>
              <p className="text-right text-[12px] leading-5 text-muted">
                Architekt
                <br />
                Investor
                <br />
                Developer
              </p>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
