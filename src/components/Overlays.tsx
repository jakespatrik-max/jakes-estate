import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react'
import { company, type CompletedProject, type PortfolioProject } from '../data'
import { luxEase, useLockBody } from '../lib'
import { Wordmark } from './Wordmark'

function OverlayShell({
  open,
  onClose,
  labelledBy,
  children,
  align = 'right',
}: {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: ReactNode
  align?: 'right' | 'center'
}) {
  useLockBody(open)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Zavřít"
            className="absolute inset-0 bg-ink/50"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={
              align === 'right'
                ? 'relative ml-auto flex h-full w-full max-w-[560px] flex-col overflow-y-auto bg-limestone'
                : 'relative m-auto flex max-h-[90svh] w-[min(920px,calc(100%-24px))] flex-col overflow-y-auto bg-limestone'
            }
            initial={align === 'right' ? { x: 40, opacity: 0 } : { y: 24, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={align === 'right' ? { x: 32, opacity: 0 } : { y: 16, opacity: 0 }}
            transition={{ duration: 0.45, ease: luxEase }}
          >
            <div className="flex items-center px-6 pb-4 pt-6 md:px-8">
              <Wordmark />
            </div>
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Zavřít"
      className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-limestone/90 text-ink"
    >
      <X size={18} strokeWidth={1.3} />
    </button>
  )
}

type ProjectDrawerProps = {
  project: PortfolioProject | null
  onClose: () => void
  onInquire: (project: PortfolioProject) => void
}

export function ProjectDrawer({ project, onClose, onInquire }: ProjectDrawerProps) {
  const titleId = useId()

  return (
    <OverlayShell open={Boolean(project)} onClose={onClose} labelledBy={titleId}>
      {project ? (
        <>
          <CloseButton onClose={onClose} />
          <img src={project.image} alt={project.title} className="aspect-[4/3] w-full object-cover object-center" />
          {project.gallery?.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              className="aspect-[4/3] w-full object-cover object-center"
            />
          ))}
          <div className="px-6 py-8 md:px-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-brass">
              {project.status} · {project.location}
            </p>
            <h2 id={titleId} className="mt-3 font-display text-[36px] font-light leading-tight text-ink">
              {project.title}
            </h2>
            <p className="mt-3 text-[15px]">{project.kind}</p>
            {project.metric ? (
              <p className="mt-6">
                <span className="tabular font-display text-[40px] text-ink">{project.metric}</span>
                <span className="mt-1 block text-[12px] uppercase tracking-[0.14em] text-muted">
                  {project.metricLabel}
                </span>
              </p>
            ) : null}
            <div className="mt-6 space-y-4 text-[15px] leading-7">
              {project.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="sticky bottom-0 mt-8 flex flex-wrap gap-3 border-t border-ink/10 bg-limestone py-4 md:static md:border-0 md:py-0">
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-ink/15 px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-ink hover:border-brass hover:text-brass"
                >
                  {project.hrefLabel}
                  <ArrowUpRight size={14} strokeWidth={1.4} />
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => onInquire(project)}
                className="bg-ink px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-limestone hover:bg-brass"
              >
                Poptat tento projekt
              </button>
            </div>
          </div>
        </>
      ) : null}
    </OverlayShell>
  )
}

type CompletedModalProps = {
  project: CompletedProject | null
  onClose: () => void
  onInquire: (title: string) => void
}

export function CompletedModal({ project, onClose, onInquire }: CompletedModalProps) {
  const titleId = useId()
  const [showBefore, setShowBefore] = useState(false)

  useEffect(() => {
    setShowBefore(false)
  }, [project])

  const image = project
    ? showBefore && project.beforeImage
      ? project.beforeImage
      : project.beforeImage
        ? project.image
        : (project.cardImage ?? project.image)
    : ''

  return (
    <OverlayShell open={Boolean(project)} onClose={onClose} labelledBy={titleId} align="center">
      {project ? (
        <>
          <CloseButton onClose={onClose} />
          <img src={image} alt={project.title} className="aspect-[4/3] max-h-[52svh] w-full object-cover object-center" />
          <div className="px-6 py-8 md:px-10">
            <p className="text-[11px] uppercase tracking-[0.18em] text-brass">
              {project.city} · {project.year}
            </p>
            <h2 id={titleId} className="mt-3 font-display text-[36px] font-light text-ink">
              {project.title}
            </h2>
            <p className="mt-3 tabular text-[15px] text-ink">
              {project.units} bytů
            </p>
            <p className="mt-4 max-w-2xl text-[15px] leading-7">{project.scope}</p>
            {project.beforeImage ? (
              <div className="mt-6 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowBefore(true)}
                  className={`border px-4 py-2 text-[11px] uppercase tracking-[0.16em] ${
                    showBefore ? 'border-brass text-brass' : 'border-ink/15 text-body'
                  }`}
                >
                  Před
                </button>
                <button
                  type="button"
                  onClick={() => setShowBefore(false)}
                  className={`border px-4 py-2 text-[11px] uppercase tracking-[0.16em] ${
                    !showBefore ? 'border-brass text-brass' : 'border-ink/15 text-body'
                  }`}
                >
                  Po
                </button>
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => onInquire(project.title)}
              className="mt-8 bg-ink px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-limestone hover:bg-brass"
            >
              Domluvit konzultaci
            </button>
          </div>
        </>
      ) : null}
    </OverlayShell>
  )
}

type ConsultDrawerProps = {
  open: boolean
  projectName?: string
  onClose: () => void
  onPrivacy: () => void
}

export function ConsultDrawer({ open, projectName, onClose, onPrivacy }: ConsultDrawerProps) {
  const titleId = useId()
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setSent(false)
      setSending(false)
      setError('')
    }
  }, [open, projectName])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const interest = String(data.get('interest') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const consent = data.get('consent')
    if (!name || !email) {
      setError('Vyplňte prosím jméno a e-mail.')
      return
    }
    if (!consent) {
      setError('Pro odeslání je nutný souhlas se zpracováním osobních údajů.')
      return
    }

    const formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('phone', phone)
    formData.append('interest', interest)
    formData.append('message', message)
    formData.append('_subject', 'Nová poptávka z jakes.estate')

    setError('')
    setSending(true)
    try {
      const res = await fetch('https://formspree.io/f/xbdqbkyk', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })
      if (res.ok) {
        setSent(true)
      } else {
        setError('submit-failed')
      }
    } catch {
      setError('submit-failed')
    } finally {
      setSending(false)
    }
  }

  return (
    <OverlayShell open={open} onClose={onClose} labelledBy={titleId}>
      <CloseButton onClose={onClose} />
      <div className="px-6 py-8 md:px-8">
        <p className="text-[11px] uppercase tracking-[0.18em] text-brass">Konzultace</p>
        <h2 id={titleId} className="mt-3 font-display text-[34px] font-light text-ink">
          Domluvit konzultaci
        </h2>
        <p className="mt-3 text-[15px] leading-7">
          Úvodní hovor trvá 30 minut. Ujasníme si objem, časový horizont a vhodný typ spolupráce.
        </p>
        {projectName ? (
          <p className="mt-4 text-[13px] uppercase tracking-[0.14em] text-muted">
            Zájem o projekt: {projectName}
          </p>
        ) : null}

        {sent ? (
          <div className="mt-8 border border-brass/40 bg-travertine px-5 py-6">
            <p className="font-display text-[26px] text-ink">Děkujeme.</p>
            <p className="mt-3 text-[14px] leading-7">
              Děkujeme, zpráva byla odeslána. Ozveme se zpravidla do 24 hodin.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 border border-ink/15 px-4 py-2 text-[11px] uppercase tracking-[0.16em]"
            >
              Zavřít
            </button>
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.16em] text-muted">Jméno</span>
              <input
                name="name"
                autoComplete="name"
                className="mt-2 w-full border-b border-ink/15 bg-transparent py-2.5 text-[15px] text-ink outline-none focus:border-brass"
              />
            </label>
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.16em] text-muted">E-mail</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                className="mt-2 w-full border-b border-ink/15 bg-transparent py-2.5 text-[15px] text-ink outline-none focus:border-brass"
              />
            </label>
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.16em] text-muted">Telefon</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                className="mt-2 w-full border-b border-ink/15 bg-transparent py-2.5 text-[15px] text-ink outline-none focus:border-brass"
              />
            </label>
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.16em] text-muted">Zájem</span>
              <select
                name="interest"
                defaultValue={projectName ? 'projekt' : 'konzultace'}
                className="mt-2 w-full border-b border-ink/15 bg-transparent py-2.5 text-[15px] text-ink outline-none focus:border-brass"
              >
                <option value="konzultace">Úvodní konzultace</option>
                <option value="development">Rezidenční development</option>
                <option value="cinzovni">Činžovní domy</option>
                <option value="rekreace">Rekreační nemovitosti</option>
                <option value="projekt">Konkrétní projekt</option>
              </select>
            </label>
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.16em] text-muted">Zpráva</span>
              <textarea
                name="message"
                rows={4}
                defaultValue={projectName ? `Mám zájem o projekt ${projectName}.` : ''}
                className="mt-2 w-full resize-none border-b border-ink/15 bg-transparent py-3 text-[15px] text-ink outline-none focus:border-brass"
              />
            </label>
            <label className="flex items-start gap-3 text-[13px] leading-6">
              <input name="consent" type="checkbox" className="mt-1 accent-[#B08D52]" />
              <span>
                Souhlasím se zpracováním osobních údajů za účelem vyřízení poptávky.{' '}
                <button type="button" onClick={onPrivacy} className="underline decoration-brass">
                  Ochrana osobních údajů
                </button>
              </span>
            </label>
            {error === 'submit-failed' ? (
              <p className="text-[13px] leading-6 text-ink">
                Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám zavolejte na{' '}
                <a href={company.phoneHref} className="tabular underline decoration-brass">
                  {company.phone}
                </a>
                .
              </p>
            ) : error ? (
              <p className="text-[13px] text-ink">{error}</p>
            ) : null}
            <button
              type="submit"
              disabled={sending}
              className="bg-ink px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-limestone hover:bg-brass disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? 'Odesílám…' : 'Odeslat poptávku'}
            </button>
            <p className="text-[12px] leading-5 text-muted">
              Ozveme se zpravidla do 24 hodin. Telefon:{' '}
              <a href={company.phoneHref} className="tabular">
                {company.phone}
              </a>
            </p>
          </form>
        )}
      </div>
    </OverlayShell>
  )
}

type LegalModalProps = {
  kind: 'cookies' | 'privacy' | null
  onClose: () => void
}

export function LegalModal({ kind, onClose }: LegalModalProps) {
  const titleId = useId()
  const title = kind === 'cookies' ? 'Cookies' : 'Ochrana osobních údajů'

  return (
    <OverlayShell open={Boolean(kind)} onClose={onClose} labelledBy={titleId} align="center">
      <CloseButton onClose={onClose} />
      <div className="px-6 py-10 md:px-10">
        <p className="text-[11px] uppercase tracking-[0.18em] text-brass">Právní informace</p>
        <h2 id={titleId} className="mt-3 font-display text-[36px] font-light text-ink">
          {title}
        </h2>
        {kind === 'cookies' ? (
          <div className="mt-6 space-y-4 text-[15px] leading-7">
            <p>
              Tento web používá pouze technické úložiště prohlížeče, aby si zapamatoval vaši volbu
              ohledně cookies. Nepoužíváme analytické ani marketingové cookies.
            </p>
            <p>
              Volbu můžete kdykoli změnit smazáním údajů webu v prohlížeči. Správcem je{' '}
              {company.name}, {company.street}, {company.city}, IČ: {company.ico}.
            </p>
          </div>
        ) : null}
        {kind === 'privacy' ? (
          <div className="mt-6 space-y-4 text-[15px] leading-7">
            <p>
              Správcem osobních údajů je {company.name}, se sídlem {company.street}, {company.city},
              IČ: {company.ico}, DIČ: {company.dic}.
            </p>
            <p>
              Údaje z konzultačního formuláře, tedy jméno, e-mail, telefon, zájem a obsah zprávy,
              zpracováváme pouze za účelem vyřízení poptávky a navazující komunikace. Právním
              základem je váš souhlas a jednání o smlouvě.
            </p>
            <p>
              Poptávky z formuláře doručujeme prostřednictvím služby Formspree, která vystupuje jako
              zpracovatel osobních údajů pro {company.name}. Formulář odesílá údaje na adresu
              https://formspree.io/f/xbdqbkyk.
            </p>
            <p>
              Máte právo na přístup k údajům, jejich opravu, výmaz, omezení zpracování, námitku a
              právo podat stížnost u Úřadu pro ochranu osobních údajů. Žádost lze podat stejným
              kontaktem, jakým probíhá komunikace se správcem.
            </p>
          </div>
        ) : null}
      </div>
    </OverlayShell>
  )
}

const CONSENT_KEY = 'jakes-estate-cookie-consent'

export function CookieBanner({ onOpenCookies }: { onOpenCookies: () => void }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(window.localStorage.getItem(CONSENT_KEY) !== 'accepted')
  }, [])

  if (!visible) return null

  return (
    <div className="fixed inset-x-4 bottom-4 z-[60] max-w-md border border-ink/10 bg-limestone px-5 py-4 shadow-[0_20px_60px_rgba(14,14,12,0.12)] md:left-6 md:right-auto md:bottom-6">
      <p className="text-[13px] leading-6 text-body">
        Tento web ukládá pouze technickou volbu cookies.{' '}
        <button type="button" onClick={onOpenCookies} className="underline decoration-brass">
          Podrobnosti
        </button>
      </p>
      <button
        type="button"
        onClick={() => {
          window.localStorage.setItem(CONSENT_KEY, 'accepted')
          setVisible(false)
        }}
        className="mt-3 bg-ink px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-limestone"
      >
        Rozumím
      </button>
    </div>
  )
}
