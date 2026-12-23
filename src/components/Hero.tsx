import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { luxEase, usePrefersReducedMotion } from '../lib'

type HeroProps = {
  onConsult: () => void
}

const lines = ['Nemovitosti,', 'které mají smysl', 'i za 10 let.']

export function Hero({ onConsult }: HeroProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14])

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden bg-ink">
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { y, scale }}
        initial={reduced ? false : { scale: 1.12 }}
        animate={reduced ? undefined : { scale: 1.04 }}
        transition={{ duration: 1.8, ease: luxEase }}
      >
        <img
          src="/img/hero-prague-sunset.jpg"
          alt="Pražské střechy, barokní kupole a Vltava v mlze při zlatém západu slunce"
          className="h-full w-full object-cover object-[68%_center] md:object-[62%_center]"
        />
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(22,14,8,0.74)_0%,rgba(22,14,8,0.46)_30%,rgba(22,14,8,0.12)_54%,rgba(22,14,8,0)_74%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#160e08]/58 via-[#160e08]/12 to-[#160e08]/16 md:from-[#160e08]/18 md:via-transparent md:to-[#160e08]/10" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-16 pt-32 md:justify-center md:px-10 md:pb-24 lg:px-16">
        <motion.p
          className="mb-6 max-w-[28ch] text-[11px] font-medium uppercase leading-5 tracking-[0.22em] text-brass md:max-w-none md:tracking-[0.28em]"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: luxEase }}
        >
          Patrik Jakeš · Architekt & Investor · Praha
        </motion.p>

        <h1 className="max-w-[14ch] font-display text-[48px] font-light leading-[0.92] tracking-[-0.03em] text-limestone sm:text-[68px] md:text-[84px] lg:text-[96px]">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block text-white"
                initial={reduced ? false : { y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.22 + index * 0.12, ease: luxEase }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-8 max-w-xl text-[15px] leading-7 text-white/90 md:text-[16px]"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: luxEase }}
        >
          Budujeme stabilní nemovitostní portfolio skrze výběr lokalit, rekonstrukce, správu
          výnosových nemovitostí a rezidenční development. S důrazem na architekturu, dlouhodobou
          hodnotu a kontrolu nad projektem.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-4"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: luxEase }}
        >
          <a
            href="#portfolio"
            className="bg-limestone px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-brass hover:text-limestone"
          >
            Prohlédnout portfolio
          </a>
          <button
            type="button"
            onClick={onConsult}
            className="border border-limestone/40 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-limestone transition-colors hover:border-brass hover:text-brass"
          >
            Domluvit konzultaci
          </button>
        </motion.div>
      </div>
    </section>
  )
}
