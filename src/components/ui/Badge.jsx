const tones = {
  danger:
    'border-[rgba(235,87,87,0.3)] bg-[rgba(235,87,87,0.12)] text-[var(--color-danger)]',
  warning:
    'border-[rgba(242,201,76,0.3)] bg-[rgba(242,201,76,0.12)] text-[var(--color-warning)]',
  info:
    'border-[rgba(0,194,255,0.3)] bg-[rgba(0,194,255,0.12)] text-[var(--color-accent)]',
  success:
    'border-[rgba(39,174,96,0.3)] bg-[rgba(39,174,96,0.12)] text-[var(--color-success)]',
  neutral:
    'border-white/10 bg-white/5 text-[var(--color-text-secondary)]',
}

function Badge({ children, tone = 'neutral', className = '' }) {
  const classes = [
    'inline-flex w-fit items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.02em]',
    tones[tone],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <span className={classes}>{children}</span>
}

export default Badge
