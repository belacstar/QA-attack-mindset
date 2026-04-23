import { motion as Motion } from 'framer-motion'

function ImagePanel({
  image,
  alt,
  label,
  title,
  description,
  className = '',
  imageClassName = '',
  contentClassName = '',
  delay = 0,
}) {
  const classes = [
    'group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[rgba(6,18,38,0.88)] shadow-[0_22px_70px_rgba(0,0,0,0.22)]',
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
      <img
        alt={alt}
        className={`h-full w-full object-cover transition duration-700 group-hover:scale-[1.04] ${imageClassName}`}
        src={image}
      />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,20,0.08),rgba(4,10,20,0.22)_38%,rgba(4,10,20,0.9)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(4,10,20,0.48),transparent)]" />

      {label ? (
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-[rgba(0,194,255,0.2)] bg-[rgba(6,18,38,0.44)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)] backdrop-blur-xl">
          {label}
        </span>
      ) : null}

      {(title || description) && (
        <div className={`absolute inset-x-0 bottom-0 p-5 ${contentClassName}`}>
          {title ? (
            <h3 className="text-xl font-semibold text-white sm:text-2xl">
              {title}
            </h3>
          ) : null}
          {description ? (
            <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--color-text-secondary)]">
              {description}
            </p>
          ) : null}
        </div>
      )}
    </Motion.div>
  )
}

export default ImagePanel
