import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { completedProjects, type CompletedProject } from '../data'
import { Hairline, Reveal, SectionEyebrow } from './Reveal'

type CompletedProps = {
  onOpen: (project: CompletedProject) => void
}

export function Completed({ onOpen }: CompletedProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [canScroll, setCanScroll] = useState(false)

  const syncFromScroll = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanScroll(max > 4)
    setProgress(max <= 0 ? 0 : el.scrollLeft / max)
  }, [])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollLeft = 0
    syncFromScroll()
    el.addEventListener('scroll', syncFromScroll, { passive: true })
    window.addEventListener('resize', syncFromScroll)
    return () => {
      el.removeEventListener('scroll', syncFromScroll)
      window.removeEventListener('resize', syncFromScroll)
    }
  }, [syncFromScroll])

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-completed-card]')
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const onSlider = (value: number) => {
    const el = scrollerRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    el.scrollLeft = (value / 1000) * max
    setProgress(value / 1000)
  }

  return (
    <section id="dokoncene" className="overflow-x-clip bg-travertine">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <SectionEyebrow>Dokončené developerské projekty</SectionEyebrow>
            <h2 className="max-w-[16ch] font-display text-[40px] font-light leading-[0.96] tracking-[-0.03em] text-ink md:text-[56px]">
              153 bytů napříč 6 projekty
            </h2>
            <p className="mt-6 max-w-2xl text-[16px] leading-8">
              Projekty realizované v minulých letech v rámci rodinných developerských společností
              PRETOL s.r.o. a Jakeš Development s.r.o.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:text-right">
            <p className="tabular font-display text-[64px] font-light leading-none text-ink">153</p>
            <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-muted">
              bytů realizováno
            </p>
          </Reveal>
        </div>

        <Hairline className="mt-10" />
      </div>

      <div
        ref={scrollerRef}
        className="completed-track mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 no-scrollbar scroll-pl-5 md:scroll-pl-10 md:px-10 lg:scroll-pl-16 lg:px-16"
        aria-label="Dokončené projekty"
      >
        {completedProjects.map((project) => (
          <article
            key={project.id}
            data-completed-card
            className="w-[calc((100%-1.25rem)/1.25)] shrink-0 snap-start md:w-[calc((100%-2.5rem)/2.3)] lg:w-[calc((100%-3.75rem)/3.5)]"
          >
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="group block w-full bg-limestone text-left"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.cardImage ?? project.image}
                  alt={project.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-5 py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="tabular font-display text-[28px] text-ink">{project.units}</p>
                  <p className="text-[12px] uppercase tracking-[0.14em] text-muted">bytů</p>
                </div>
                <h3 className="mt-2 font-display text-[26px] font-light text-ink">{project.title}</h3>
                <p className="mt-2 text-[13px] uppercase tracking-[0.14em] text-muted">
                  {project.city} · {project.year}
                </p>
                <p className="mt-3 text-[14px] leading-6">{project.scope}</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-6 flex max-w-[1440px] items-center gap-4 px-5 pb-24 md:px-10 md:pb-32 lg:px-16">
        <button
          type="button"
          aria-label="Předchozí dokončený projekt"
          onClick={() => scrollByCard(-1)}
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-brass hover:text-brass"
        >
          <ChevronLeft size={18} strokeWidth={1.3} />
        </button>
        <input
          className="carousel-range"
          type="range"
          min={0}
          max={1000}
          step={1}
          value={Math.round(progress * 1000)}
          aria-label="Posun dokončených projektů"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          disabled={!canScroll}
          onInput={(event) => onSlider(Number(event.currentTarget.value))}
          onChange={(event) => onSlider(Number(event.target.value))}
        />
        <button
          type="button"
          aria-label="Další dokončený projekt"
          onClick={() => scrollByCard(1)}
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-brass hover:text-brass"
        >
          <ChevronRight size={18} strokeWidth={1.3} />
        </button>
      </div>
    </section>
  )
}
