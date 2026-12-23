import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import {
  portfolioFilters,
  portfolioProjects,
  type PortfolioProject,
  type ProjectStatus,
} from '../data'
import { Hairline, Reveal, SectionEyebrow } from './Reveal'

type PortfolioProps = {
  onOpen: (project: PortfolioProject) => void
}

export function Portfolio({ onOpen }: PortfolioProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startScroll: 0,
    moved: false,
  })
  const [filter, setFilter] = useState<(typeof portfolioFilters)[number]>('Vše')
  const [progress, setProgress] = useState(0)
  const [canScroll, setCanScroll] = useState(false)

  const visible = useMemo(() => {
    if (filter === 'Vše') return portfolioProjects
    return portfolioProjects.filter((project) => project.status === (filter as ProjectStatus))
  }, [filter])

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
    el.scrollTo({ left: 0, behavior: 'smooth' })
    setProgress(0)
    const frame = window.requestAnimationFrame(syncFromScroll)
    el.addEventListener('scroll', syncFromScroll, { passive: true })
    window.addEventListener('resize', syncFromScroll)
    return () => {
      window.cancelAnimationFrame(frame)
      el.removeEventListener('scroll', syncFromScroll)
      window.removeEventListener('resize', syncFromScroll)
    }
  }, [filter, visible.length, syncFromScroll])

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-portfolio-card]')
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

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragRef.current.moved = false
    if (event.pointerType === 'touch') return
    const el = scrollerRef.current
    if (!el) return
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    }
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current
    const drag = dragRef.current
    if (!el || drag.pointerId !== event.pointerId) return
    const delta = event.clientX - drag.startX
    if (Math.abs(delta) > 6) {
      drag.moved = true
      if (!el.hasPointerCapture(event.pointerId)) el.setPointerCapture(event.pointerId)
    }
    if (drag.moved) el.scrollLeft = drag.startScroll - delta
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current
    const drag = dragRef.current
    if (drag.pointerId !== event.pointerId) return
    if (el?.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId)
    drag.pointerId = -1
  }

  const openProject = (project: PortfolioProject) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false
      return
    }
    onOpen(project)
  }

  return (
    <section id="portfolio" className="overflow-x-clip bg-limestone">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
        <Reveal>
          <SectionEyebrow>Portfolio & Aktuální projekty</SectionEyebrow>
          <h2 className="max-w-[14ch] font-display text-[40px] font-light leading-[0.96] tracking-[-0.03em] text-ink md:text-[56px]">
            Vybrané realizace a příležitosti
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-8">
            Každý projekt má jasný záměr, konkrétní ekonomiku, architektonické řešení a měřitelný
            výsledek.
          </p>
        </Reveal>

        <Hairline className="mt-10" />

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filtr projektů">
          {portfolioFilters.map((item) => {
            const active = filter === item
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`border px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? 'border-brass text-brass'
                    : 'border-ink/10 text-body hover:border-brass hover:text-ink'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 no-scrollbar scroll-pl-5 md:scroll-pl-10 md:px-10 lg:scroll-pl-16 lg:px-16"
        aria-label="Vybrané realizace a příležitosti"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {visible.length === 0 ? (
          <p className="px-5 pb-2 text-[15px] leading-7 text-body md:px-10 lg:px-16">
            V této kategorii teď není žádný projekt.
          </p>
        ) : null}
        {visible.map((project) => (
          <article
            key={project.id}
            data-portfolio-card
            className="w-[calc((100%-1.25rem)/1.25)] shrink-0 snap-start md:w-[calc((100%-2.5rem)/2.3)] lg:w-[calc((100%-3.75rem)/3.5)]"
          >
            <div className="group flex h-full flex-col bg-card text-left">
              <button
                type="button"
                onClick={() => openProject(project)}
                className="block w-full text-left"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-travertine">
                  <img
                    src={project.image}
                    alt={project.title}
                    draggable={false}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-5 pt-6">
                  <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em] text-muted">
                    <span>{project.status}</span>
                    <span>{project.location}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[28px] font-light leading-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6">{project.kind}</p>
                </div>
              </button>
              <div className="mt-auto flex items-end justify-between gap-4 px-5 pb-6 pt-5">
                {project.metric ? (
                  <p>
                    <span className="tabular font-display text-[28px] text-ink">{project.metric}</span>
                    <span className="mt-1 block text-[12px] uppercase tracking-[0.14em] text-muted">
                      {project.metricLabel}
                    </span>
                  </p>
                ) : (
                  <p className="text-[12px] uppercase tracking-[0.14em] text-muted">{project.status}</p>
                )}
                <div className="flex shrink-0 items-center gap-3">
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-brass"
                    >
                      Web
                      <ArrowUpRight size={14} strokeWidth={1.4} />
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-brass"
                  >
                    Detail
                    <ArrowUpRight size={14} strokeWidth={1.4} />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-6 flex max-w-[1440px] items-center gap-4 px-5 pb-24 md:px-10 md:pb-32 lg:px-16">
        <button
          type="button"
          aria-label="Předchozí projekt"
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
          aria-label="Posun vybraných realizací"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          disabled={!canScroll}
          onInput={(event) => onSlider(Number(event.currentTarget.value))}
          onChange={(event) => onSlider(Number(event.target.value))}
        />
        <button
          type="button"
          aria-label="Další projekt"
          onClick={() => scrollByCard(1)}
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-brass hover:text-brass"
        >
          <ChevronRight size={18} strokeWidth={1.3} />
        </button>
      </div>
    </section>
  )
}
