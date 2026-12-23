import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../lib'

type Chimney = {
  x: number
  y: number
}

type SmokeAnchor = {
  left: number
  top: number
}

const CHIMNEYS: Chimney[] = [
  { x: 348, y: 526 },
  { x: 768, y: 518 },
  { x: 896, y: 508 },
  { x: 1078, y: 518 },
]

function parseObjectPosition(token: string, box: number, rendered: number) {
  if (token.endsWith('%')) return (box - rendered) * (Number.parseFloat(token) / 100)
  if (token === 'left' || token === 'top') return 0
  if (token === 'right' || token === 'bottom') return box - rendered
  return (box - rendered) * 0.5
}

function mapCoverPoint(
  img: HTMLImageElement,
  boxWidth: number,
  boxHeight: number,
  point: Chimney,
): SmokeAnchor | null {
  const naturalWidth = img.naturalWidth
  const naturalHeight = img.naturalHeight
  if (!naturalWidth || !naturalHeight || !boxWidth || !boxHeight) return null

  const scale = Math.max(boxWidth / naturalWidth, boxHeight / naturalHeight)
  const renderedWidth = naturalWidth * scale
  const renderedHeight = naturalHeight * scale
  const [rawX = '50%', rawY = '50%'] = getComputedStyle(img).objectPosition.split(' ')
  const offsetX = parseObjectPosition(rawX, boxWidth, renderedWidth)
  const offsetY = parseObjectPosition(rawY, boxHeight, renderedHeight)

  return {
    left: offsetX + (point.x / naturalWidth) * renderedWidth,
    top: offsetY + (point.y / naturalHeight) * renderedHeight,
  }
}

function Bird({ delay, duration, top, size }: { delay: string; duration: string; top: string; size: number }) {
  return (
    <span
      className="hero-bird"
      style={{ animationDelay: delay, animationDuration: duration, top, width: size, height: size * 0.55 }}
    >
      <svg viewBox="0 0 24 12" aria-hidden="true">
        <path className="hero-bird-wing hero-bird-wing-left" d="M12 7.2 C8.4 6.4 5.2 4.2 2.2 5.4" />
        <path className="hero-bird-wing hero-bird-wing-right" d="M12 7.2 C15.6 6.4 18.8 4.2 21.8 5.4" />
      </svg>
    </span>
  )
}

export function HeroAtmosphere() {
  const reduced = usePrefersReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const [anchors, setAnchors] = useState<(SmokeAnchor & Chimney)[]>([])

  useEffect(() => {
    const frame = frameRef.current
    const img = imageRef.current
    if (!frame || !img) return

    const update = () => {
      const next = CHIMNEYS.flatMap((chimney) => {
        const mapped = mapCoverPoint(img, frame.clientWidth, frame.clientHeight, chimney)
        return mapped ? [{ ...mapped, ...chimney }] : []
      })
      setAnchors(next)
    }

    update()
    img.addEventListener('load', update)
    const observer = new ResizeObserver(update)
    observer.observe(frame)
    window.addEventListener('resize', update)
    return () => {
      img.removeEventListener('load', update)
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div ref={frameRef} className="absolute inset-0 overflow-hidden">
      <div className={`absolute inset-0 ${reduced ? '' : 'hero-kenburns'}`}>
        <img
          ref={imageRef}
          src="/img/hero-prague-sunset.jpg"
          alt="Pražské střechy, barokní kupole a Vltava v mlze při zlatém západu slunce"
          className="h-full w-full object-cover object-[68%_center] md:object-[62%_center]"
        />
        {!reduced
          ? anchors.map((anchor) => (
              <span
                key={`${anchor.x}-${anchor.y}`}
                className="hero-smoke"
                data-hero-smoke
                data-chimney-x={anchor.x}
                data-chimney-y={anchor.y}
                style={{ left: anchor.left, top: anchor.top }}
              >
                <span className="hero-smoke-puff" />
                <span className="hero-smoke-puff hero-smoke-puff-late" />
                <span className="hero-smoke-puff hero-smoke-puff-later" />
              </span>
            ))
          : null}
      </div>

      {!reduced ? (
        <>
          <div className="hero-mist hero-mist-a" />
          <div className="hero-mist hero-mist-b" />
          <div className="hero-birds" aria-hidden="true">
            <Bird delay="2s" duration="18s" top="18%" size={9} />
            <Bird delay="2.8s" duration="18s" top="20.5%" size={7} />
            <Bird delay="16s" duration="21s" top="16%" size={8} />
            <Bird delay="17.1s" duration="21s" top="19%" size={6} />
            <Bird delay="17.8s" duration="21s" top="17.4%" size={7} />
          </div>
        </>
      ) : null}
    </div>
  )
}
