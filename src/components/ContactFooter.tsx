import { company, participationBenefits } from '../data'
import { Reveal, SectionEyebrow } from './Reveal'
import { Wordmark } from './Wordmark'

type ContactProps = {
  onConsult: () => void
}

export function Contact({ onConsult }: ContactProps) {
  return (
    <section id="kontakt" className="bg-ink text-limestone">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1.1fr_0.9fr] lg:px-16">
        <Reveal>
          <SectionEyebrow>Kontakt</SectionEyebrow>
          <h2 className="max-w-[12ch] font-display text-[42px] font-light leading-[0.95] tracking-[-0.03em] md:text-[64px]">
            Pojďme se bavit o konkrétní investici.
          </h2>
          <p className="mt-8 max-w-xl text-[16px] leading-8 text-limestone/72">
            Každá spolupráce je individuální. Nejde o anonymní produkt, ale o konkrétní projekt,
            konkrétní strukturu a konkrétní výstup.
          </p>
          <button
            type="button"
            onClick={onConsult}
            className="mt-10 bg-limestone px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-brass hover:text-limestone"
          >
            Domluvit konzultaci
          </button>
        </Reveal>

        <Reveal delay={0.08} className="space-y-8">
          <ul className="space-y-4">
            {participationBenefits.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-7 text-limestone/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                {item}
              </li>
            ))}
          </ul>
          <div className="border-t border-limestone/10 pt-8 text-[14px] leading-7 text-limestone/70">
            <p>Praha, Česká republika</p>
            <p>{company.name}</p>
            <p>{company.street}</p>
            <p>{company.city}</p>
            <p className="tabular">IČ: {company.ico}</p>
            <p className="tabular">DIČ: {company.dic}</p>
            <p className="mt-3">
              <a href={company.phoneHref} className="tabular text-limestone hover:text-brass">
                {company.phone}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

type FooterProps = {
  onCookies: () => void
  onPrivacy: () => void
}

export function Footer({ onCookies, onPrivacy }: FooterProps) {
  return (
    <footer className="border-t border-ink/8 bg-limestone">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 pb-28 md:flex-row md:items-center md:justify-between md:px-10 md:pb-10 lg:px-16">
        <div className="flex flex-col gap-3">
          <Wordmark />
          <p className="text-[13px] text-muted">© 2026 Patrik Jakeš · Jakes.Estate s.r.o.</p>
        </div>
        <div className="flex flex-wrap gap-6 text-[12px] uppercase tracking-[0.16em] text-body">
          <button type="button" onClick={onCookies} className="hover:text-brass">
            Cookies
          </button>
          <button type="button" onClick={onPrivacy} className="hover:text-brass">
            Ochrana osobních údajů
          </button>
        </div>
      </div>
    </footer>
  )
}
