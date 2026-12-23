import { useCallback, useEffect, useRef, useState } from 'react'
import { Hairline, Reveal, SectionEyebrow } from './Reveal'

const PRESETS = [
  { id: 'before', label: 'Před', value: 92 },
  { id: 'mid', label: '50/50', value: 50 },
  { id: 'after', label: 'Po', value: 8 },
] as const

export function BeforeAfter() {
  const frameRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const dragging = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current
    if (!frame) return
    const rect = frame.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(96, Math.max(4, next)))
  }, [])

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (!dragging.current) return
      updateFromClientX(event.clientX)
    }
    const onUp = () => {
      dragging.current = false
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [updateFromClientX])

  return (
    <section id="gemini" className="bg-ink text-limestone">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <Reveal>
            <SectionEyebrow>Gemini Kolín · 2024</SectionEyebrow>
            <h2 className="max-w-[12ch] font-display text-[40px] font-light leading-[0.96] tracking-[-0.03em] md:text-[56px]">
              Z původního domu nové bydlení
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xl text-[15px] leading-7 text-limestone/72">
              Skutečné fotografie před rekonstrukcí a po ní. Gemini Kolín vznikl jako kompletní
              development management od A do Z: akvizice, architektonický návrh, inženýring, stavba
              a prodej. Výsledkem je 34 bytů v Kolíně.
            </p>
          </Reveal>
        </div>

        <Hairline className="mt-10" />

        <Reveal className="mt-10">
          <div
            ref={frameRef}
            className="relative aspect-[4/3] overflow-hidden bg-travertine select-none touch-none md:aspect-[16/10]"
            onPointerDown={(event) => {
              dragging.current = true
              updateFromClientX(event.clientX)
            }}
          >
            <img
              src="/img/completed-kolin-after.jpg"
              alt="Gemini Kolín po rekonstrukci"
              className="absolute inset-0 h-full w-full object-cover object-[42%_center]"
              draggable={false}
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src="/img/completed-kolin-before.jpg"
                alt="Gemini Kolín před rekonstrukcí"
                className="absolute inset-0 h-full w-full object-cover object-[48%_center]"
                draggable={false}
              />
            </div>

            <div
              className="absolute inset-y-0 z-10 w-px bg-brass"
              style={{ left: `${position}%` }}
            >
              <button
                type="button"
                role="slider"
                aria-label="Porovnání stavu před a po rekonstrukci"
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(position)}
                aria-valuetext={`${Math.round(position)} procent původního stavu`}
                className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brass bg-ink text-brass"
                onKeyDown={(event) => {
                  if (event.key === 'ArrowLeft') {
                    event.preventDefault()
                    setPosition((value) => Math.max(4, value - 4))
                  }
                  if (event.key === 'ArrowRight') {
                    event.preventDefault()
                    setPosition((value) => Math.min(96, value + 4))
                  }
                  if (event.key === 'Home') {
                    event.preventDefault()
                    setPosition(4)
                  }
                  if (event.key === 'End') {
                    event.preventDefault()
                    setPosition(96)
                  }
                }}
              >
                <span className="flex gap-1" aria-hidden="true">
                  <span className="h-3 w-px bg-brass" />
                  <span className="h-3 w-px bg-brass" />
                </span>
              </button>
            </div>

            <span className="absolute left-4 top-4 bg-ink/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em]">
              Před
            </span>
            <span className="absolute right-4 top-4 bg-ink/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em]">
              Po
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-2">
              {PRESETS.map((preset) => {
                const active =
                  (preset.id === 'before' && position < 30) ||
                  (preset.id === 'mid' && position >= 30 && position <= 70) ||
                  (preset.id === 'after' && position > 70)
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setPosition(preset.value)}
                    className={`border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? 'border-brass text-brass'
                        : 'border-limestone/20 text-limestone/70 hover:border-brass hover:text-brass'
                    }`}
                  >
                    {preset.label}
                  </button>
                )
              })}
            </div>
            <p className="tabular text-[12px] uppercase tracking-[0.16em] text-limestone/55">
              34 bytů · Kolín · 2024
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
