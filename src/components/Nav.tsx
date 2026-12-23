import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navItems } from '../data'
import { luxEase, useLockBody } from '../lib'
import { Wordmark } from './Wordmark'

type NavProps = {
  onConsult: () => void
}

export function Nav({ onConsult }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useLockBody(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const light = !scrolled && !open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500 ${
          scrolled || open
            ? 'border-b border-ink/8 bg-limestone/95 text-ink'
            : 'border-b border-transparent bg-transparent text-limestone'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10 lg:px-16">
          <a href="#top" className="group flex items-center" aria-label="JAKES.ESTATE, úvod">
            <Wordmark tone={light ? 'light' : 'dark'} />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Hlavní navigace">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[12px] uppercase tracking-[0.18em] transition-colors ${
                  light ? 'text-limestone/80 hover:text-limestone' : 'text-body hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onConsult}
              className={`border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                light
                  ? 'border-limestone/40 text-limestone hover:border-brass hover:text-brass'
                  : 'border-ink/20 text-ink hover:border-brass hover:text-brass'
              }`}
            >
              Domluvit konzultaci
            </button>
          </nav>

          <button
            type="button"
            className="lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Zavřít menu' : 'Otevřít menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} strokeWidth={1.25} /> : <Menu size={22} strokeWidth={1.25} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            className="fixed inset-0 z-40 bg-limestone px-6 pb-10 pt-28 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: luxEase }}
          >
            <nav className="flex flex-col gap-6" aria-label="Mobilní navigace">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-4xl text-ink"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.45, ease: luxEase }}
                >
                  {item.label}
                </motion.a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onConsult()
                }}
                className="mt-6 w-fit border border-ink/20 px-5 py-3 text-[12px] uppercase tracking-[0.2em] text-ink"
              >
                Domluvit konzultaci
              </button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
