import { motion as Motion } from 'framer-motion'
import Badge from './Badge.jsx'

function CodeWindow({
  eyebrow,
  title,
  description,
  badge,
  badgeTone = 'info',
  className = '',
  delay = 0,
  children,
}) {
  const classes = [
    'code-surface relative overflow-hidden rounded-[1.9rem] p-5 sm:p-6',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Motion.div
      className={classes}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut', delay }}
    >
      <div className="pointer-events-none absolute inset-0 tech-grid opacity-30" />
      <div className="pointer-events-none absolute left-[-3rem] top-[-3rem] h-24 w-24 rounded-full bg-[rgba(0,194,255,0.12)] blur-3xl" />

      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-danger)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-warning)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)]" />
          </div>
          {badge ? <Badge tone={badgeTone}>{badge}</Badge> : null}
        </div>

        {eyebrow ? (
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            {eyebrow}
          </p>
        ) : null}

        {title ? (
          <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
            {title}
          </h3>
        ) : null}

        {description ? (
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-text-secondary)]">
            {description}
          </p>
        ) : null}

        <div className="mt-5 rounded-[1.4rem] border border-white/8 bg-[rgba(255,255,255,0.02)] p-4 sm:p-5">
          {children}
        </div>
      </div>
    </Motion.div>
  )
}

export default CodeWindow
