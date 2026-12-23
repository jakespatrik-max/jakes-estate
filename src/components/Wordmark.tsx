type WordmarkProps = {
  tone?: 'dark' | 'light'
  size?: 'nav' | 'section'
  className?: string
}

export function Wordmark({ tone = 'dark', size = 'nav', className = '' }: WordmarkProps) {
  const sizeClass =
    size === 'section' ? 'text-[28px] md:text-[36px]' : 'text-[15px] md:text-[17px]'

  return (
    <span
      className={`wordmark inline-flex items-baseline whitespace-nowrap font-sans font-extrabold uppercase not-italic leading-none tracking-[0.04em] ${sizeClass} ${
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
