type WordmarkProps = {
  tone?: 'dark' | 'light'
  className?: string
}

export function Wordmark({ tone = 'dark', className = '' }: WordmarkProps) {
  return (
    <span
      className={`wordmark inline-flex items-baseline whitespace-nowrap font-sans text-[15px] font-extrabold uppercase not-italic leading-none tracking-[0.04em] md:text-[17px] ${
        tone === 'light' ? 'text-white' : 'text-[#0A0A08]'
      } ${className}`}
    >
      JAKES
      <span
        aria-hidden="true"
        className="mx-[0.2em] inline-block h-[0.18em] w-[0.18em] shrink-0 rounded-full bg-[#C49A5A]"
      />
      ESTATE
    </span>
  )
}
