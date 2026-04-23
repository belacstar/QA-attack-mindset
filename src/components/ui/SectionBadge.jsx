function SectionBadge({ children }) {
  return (
    <span className="inline-flex w-fit items-center rounded-full border border-[rgba(0,194,255,0.2)] bg-[rgba(0,194,255,0.08)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      {children}
    </span>
  )
}

export default SectionBadge
