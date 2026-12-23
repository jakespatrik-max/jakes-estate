import { participationBenefits, participationTypes } from '../data'
import { Hairline, Reveal, SectionEyebrow } from './Reveal'

type ParticipationProps = {
  onConsult: () => void
}

export function Participation({ onConsult }: ParticipationProps) {
  return (
    <section id="spoluprace" className="bg-travertine">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <SectionEyebrow>Spolupráce na projektech</SectionEyebrow>
            <h2 className="max-w-[12ch] font-display text-[40px] font-light leading-[0.96] tracking-[-0.03em] text-ink md:text-[56px]">
              Privátní účast na konkrétním projektu
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xl text-[16px] leading-8">
              Připravujeme rezidenční a výnosové projekty, u kterých může být pro vybrané partnery
              otevřena možnost participace. Nejde o anonymní produkt, ale o konkrétní projekt,
              konkrétní strukturu a konkrétní výstup.
            </p>
          </Reveal>
        </div>

        <Hairline className="mt-12" />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {participationTypes.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.07} className="bg-limestone px-6 py-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-brass">Aktuálně připravujeme</p>
              <h3 className="mt-4 font-display text-[28px] font-light text-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-7">{item.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {participationBenefits.map((benefit, index) => (
            <Reveal
              key={benefit}
              delay={index * 0.05}
              className="flex items-start gap-4 border-t border-ink/10 py-5"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
              <p className="text-[15px] leading-7 text-ink">{benefit}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <button
            type="button"
            onClick={onConsult}
            className="bg-ink px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-limestone transition-colors hover:bg-brass"
          >
            Domluvit konzultaci
          </button>
        </Reveal>
      </div>
    </section>
  )
}
