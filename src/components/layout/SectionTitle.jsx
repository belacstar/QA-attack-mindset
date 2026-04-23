import SectionBadge from '../ui/SectionBadge.jsx'

function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const center = align === 'center'
  const classes = [
    className,
    center
      ? 'mx-auto flex max-w-3xl flex-col items-center text-center'
      : 'max-w-3xl text-left',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      {eyebrow ? <SectionBadge>{eyebrow}</SectionBadge> : null}
      <h2 className="mt-6 text-3xl font-semibold leading-[1.08] text-white sm:text-4xl lg:text-[3rem]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-5 max-w-[46rem] text-[15px] leading-8 text-[var(--color-text-secondary)] sm:text-lg sm:leading-8">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}

export default SectionTitle
