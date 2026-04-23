const variants = {
  primary:
    'border-[rgba(0,194,255,0.3)] bg-[linear-gradient(135deg,rgba(47,128,237,0.98),rgba(0,194,255,0.88))] text-white shadow-[0_18px_48px_rgba(0,194,255,0.22),inset_0_1px_0_rgba(255,255,255,0.16)] hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_22px_60px_rgba(0,194,255,0.34)]',
  secondary:
    'border-[rgba(47,128,237,0.18)] bg-[rgba(255,255,255,0.05)] text-[var(--color-text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:-translate-y-1 hover:border-[rgba(0,194,255,0.38)] hover:bg-[rgba(255,255,255,0.08)] hover:shadow-[0_18px_44px_rgba(0,0,0,0.2)]',
  ghost:
    'border-[rgba(31,59,99,0.9)] bg-[rgba(11,27,52,0.46)] text-[var(--color-text-secondary)] hover:-translate-y-1 hover:border-[rgba(0,194,255,0.32)] hover:bg-[rgba(11,27,52,0.72)] hover:text-[var(--color-text-primary)]',
}

function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  target,
  rel,
  type = 'button',
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold tracking-[0.02em] transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(0,194,255,0.65)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-primary)] disabled:cursor-not-allowed disabled:opacity-55',
    variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a className={classes} href={href} target={target} rel={rel} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  )
}

export default Button
