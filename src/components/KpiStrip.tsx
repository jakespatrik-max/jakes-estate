import { useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { kpis } from '../data'
import { formatCount, usePrefersReducedMotion } from '../lib'
import { Reveal } from './Reveal'

function Counter({
  value,
  prefix,
  suffix,
}: {
  value: number
  prefix: string
  suffix: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = usePrefersReducedMotion()
  const [shown, setShown] = useState(reduced ? value : 0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setShown(value)
      return
    }

    const duration = 1400
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setShown(Math.round(value * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduced, value])

  return (
    <span
      ref={ref}
      className="tabular kpi-figure whitespace-nowrap font-display text-[40px] font-light tracking-[-0.03em] text-limestone md:text-[44px] xl:text-[48px]"
    >
      {prefix}
      {formatCount(shown)}
      {suffix ? <span className="kpi-suffix">{suffix}</span> : null}
    </span>
  )
}

export function KpiStrip() {
  return (
    <section className="bg-ink text-limestone" aria-label="Klíčová čísla">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-limestone/10 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5 lg:px-16">
        {kpis.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.06} className="px-0 py-10 sm:px-6 lg:px-7 lg:py-14">
            <Counter value={item.value} prefix={item.prefix} suffix={item.suffix} />
            <p className="mt-4 text-[13px] leading-5 text-limestone/62">{item.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
