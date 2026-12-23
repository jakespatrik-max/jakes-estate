import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  portfolioFilters,
  portfolioProjects,
  type PortfolioProject,
  type ProjectStatus,
} from '../data'
import { luxEase } from '../lib'
import { Hairline, Reveal, SectionEyebrow } from './Reveal'

type PortfolioProps = {
  onOpen: (project: PortfolioProject) => void
}

export function Portfolio({ onOpen }: PortfolioProps) {
  const [filter, setFilter] = useState<(typeof portfolioFilters)[number]>('Vše')

  const visible = useMemo(() => {
    if (filter === 'Vše') return portfolioProjects
    return portfolioProjects.filter((project) => project.status === (filter as ProjectStatus))
  }, [filter])

  return (
    <section id="portfolio" className="bg-limestone">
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

        <LayoutGroup>
          <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.45, ease: luxEase }}
                  className="group bg-card"
                >
                  <button
                    type="button"
                    onClick={() => onOpen(project)}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-travertine">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="px-5 py-6">
                      <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em] text-muted">
                        <span>{project.status}</span>
                        <span>{project.location}</span>
                      </div>
                      <h3 className="mt-3 font-display text-[28px] font-light leading-tight text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-6">{project.kind}</p>
                      <div className="mt-5 flex items-end justify-between gap-4">
                        {project.metric ? (
                          <p>
                            <span className="tabular font-display text-[28px] text-ink">
                              {project.metric}
                            </span>
                            <span className="mt-1 block text-[12px] uppercase tracking-[0.14em] text-muted">
                              {project.metricLabel}
                            </span>
                          </p>
                        ) : (
                          <p className="text-[12px] uppercase tracking-[0.14em] text-muted">
                            {project.status}
                          </p>
                        )}
                        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-brass">
                          Detail
                          <ArrowUpRight size={14} strokeWidth={1.4} />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  )
}
