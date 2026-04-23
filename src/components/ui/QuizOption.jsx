function QuizOption({
  children,
  prefix,
  onClick,
  selected,
  revealed,
  isCorrect,
  isWrong,
  disabled,
}) {
  let stateClasses =
    'border-white/10 bg-white/5 text-[var(--color-text-primary)] hover:border-[rgba(0,194,255,0.35)] hover:bg-white/8'

  if (revealed && isCorrect) {
    stateClasses =
      'border-[rgba(39,174,96,0.36)] bg-[rgba(39,174,96,0.14)] text-white shadow-[0_18px_36px_rgba(39,174,96,0.16)]'
  } else if (revealed && isWrong) {
    stateClasses =
      'border-[rgba(235,87,87,0.36)] bg-[rgba(235,87,87,0.14)] text-white shadow-[0_18px_36px_rgba(235,87,87,0.16)]'
  } else if (selected) {
    stateClasses =
      'border-[rgba(0,194,255,0.34)] bg-[rgba(0,194,255,0.12)] text-white shadow-[0_18px_36px_rgba(0,194,255,0.14)]'
  }

  return (
    <button
      className={`w-full rounded-[1.4rem] border px-4 py-4 text-left text-sm leading-7 transition duration-300 ${stateClasses}`}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      <span className="flex items-start gap-3">
        <span className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/10 bg-[rgba(255,255,255,0.04)] text-xs font-semibold uppercase text-[var(--color-accent)]">
          {prefix}
        </span>
        <span className="pt-0.5">{children}</span>
      </span>
    </button>
  )
}

export default QuizOption
