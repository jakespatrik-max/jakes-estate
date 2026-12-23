import { ArrowUpRight } from 'lucide-react'
import { philosophy, pressItems, processSteps } from '../data'
import { Hairline, Reveal, SectionEyebrow } from './Reveal'

export function Approach() {
  return (
    <>
      <section id="pristup" className="bg-limestone">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <Reveal>
            <SectionEyebrow>Jak přemýšlíme o investování</SectionEyebrow>
            <h2 className="max-w-[16ch] font-display text-[40px] font-light leading-[0.96] tracking-[-0.03em] text-ink md:text-[56px]">
              Čtyři rozhodnutí, která drží hodnotu
            </h2>
          </Reveal>
          <Hairline className="mt-10" />
          <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            {philosophy.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <p className="font-display text-[42px] font-light text-brass">{item.numeral}</p>
                <h3 className="mt-4 font-display text-[26px] font-light leading-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-4 text-[15px] leading-7">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-travertine">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <Reveal>
            <SectionEyebrow>Jak spolupráce vypadá</SectionEyebrow>
            <h2 className="max-w-[14ch] font-display text-[40px] font-light leading-[0.96] tracking-[-0.03em] text-ink md:text-[56px]">
              Od prvního hovoru k reportingu
            </h2>
          </Reveal>
          <Hairline className="mt-10" />
          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.index} delay={index * 0.06} className="border-t border-ink/10 pt-6">
                <p className="tabular text-[12px] tracking-[0.22em] text-brass">{step.index}</p>
                <h3 className="mt-4 font-display text-[26px] font-light text-ink">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-7">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-limestone">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <Reveal>
            <SectionEyebrow>V médiích</SectionEyebrow>
            <h2 className="font-display text-[40px] font-light tracking-[-0.03em] text-ink md:text-[56px]">
              Tisk
            </h2>
          </Reveal>
          <Hairline className="mt-10" />
          <div className="mt-4">
            {pressItems.map((item, index) => (
              <Reveal key={item.href} delay={index * 0.05}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-3 border-b border-ink/10 py-8 md:grid-cols-[180px_140px_1fr_auto] md:items-center"
                >
                  <p className="text-[12px] uppercase tracking-[0.16em] text-brass">{item.outlet}</p>
                  <p className="text-[13px] text-muted">{item.date}</p>
                  <p className="font-display text-[24px] font-light leading-snug text-ink transition-colors group-hover:text-brass md:text-[28px]">
                    „{item.title}“
                  </p>
                  <ArrowUpRight
                    className="text-muted transition-colors group-hover:text-brass"
                    size={18}
                    strokeWidth={1.3}
                  />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
