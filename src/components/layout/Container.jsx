function Container({ children, className = '' }) {
  const classes = [
    'mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <div className={classes}>{children}</div>
}

export default Container
