import { ArrowUpRight } from 'lucide-react'
import { Reveal, SectionEyebrow } from './Reveal'

export function PhilosophyBand() {
  return (
    <section className="bg-limestone">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden bg-travertine">
          <img
            src="/img/interior-luxury.jpg"
            alt="Obývací pokoj Chalet Leo s koňakovou koženou sedačkou, závěsným krbem a jídelním stolem"
            className="h-full w-full object-cover object-center"
          />
          <a
            href="https://chaletleo.cz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Otevřít web Chalet Leo na chaletleo.cz"
            className="absolute bottom-3 right-3 inline-flex min-h-10 items-center gap-1.5 bg-[#160e08]/64 px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-limestone backdrop-blur-[6px] transition-colors hover:bg-[#160e08]/80 hover:text-brass md:bottom-4 md:right-4"
          >
            Chaletleo.cz
            <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </div>
        <div className="flex items-center bg-limestone px-5 py-16 md:px-12 lg:px-16 lg:py-24">
          <Reveal>
            <SectionEyebrow>Filozofie · Privátní participace</SectionEyebrow>
            <h2 className="max-w-[13ch] font-display text-[38px] font-light leading-[0.96] tracking-[-0.03em] text-ink md:text-[52px]">
              Tichý luxus stojí na klidu, proporci a kontrole.
            </h2>
            <p className="mt-8 max-w-xl text-[16px] leading-8">
              Výnos vnímáme jako důsledek kvalitní akvizice, dobrého návrhu, kontroly nákladů a
              správně nastavené výstupní strategie. Ne jako výsledek slepé spekulace s trhem.
            </p>
            <p className="mt-5 max-w-xl text-[16px] leading-8">
              Pro vybrané partnery připravujeme možnost participace na rezidenčních a výnosových
              projektech. Každá spolupráce je nastavena individuálně, s jasnou strukturou,
              zajištěním, reportingem a předem definovaným výstupem.
            </p>
            <a
              href="#spoluprace"
              className="mt-10 inline-flex border-b border-brass pb-1 text-[12px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-brass"
            >
              Spolupráce na projektech
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
