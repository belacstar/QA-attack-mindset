import { motion as Motion } from 'framer-motion'

const tones = {
  primary:
    'border-[rgba(0,194,255,0.28)] bg-[rgba(0,194,255,0.12)] text-[var(--color-accent)]',
  warning:
    'border-[rgba(242,201,76,0.32)] bg-[rgba(242,201,76,0.12)] text-[var(--color-warning)]',
  danger:
    'border-[rgba(235,87,87,0.3)] bg-[rgba(235,87,87,0.12)] text-[var(--color-danger)]',
  success:
    'border-[rgba(39,174,96,0.3)] bg-[rgba(39,174,96,0.12)] text-[var(--color-success)]',
}

function FloatingLabel({
  children,
  tone = 'primary',
  delay = 0,
  className = '',
}) {
  const classes = [
    'inline-flex items-center rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] shadow-[0_12px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl',
    tones[tone],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Motion.div
      className={classes}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.5, ease: 'easeOut', delay },
        y: {
          duration: 5.5,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'mirror',
          delay,
        },
      }}
    >
      {children}
    </Motion.div>
  )
}

export default FloatingLabel
