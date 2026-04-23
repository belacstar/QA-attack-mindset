import { AnimatePresence, motion as Motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

function AccordionItem({ title, description, isOpen, onToggle, icon: Icon }) {
  return (
    <div
      className={`overflow-hidden rounded-[1.65rem] border bg-[rgba(11,27,52,0.72)] transition duration-300 ${
        isOpen
          ? 'border-[rgba(0,194,255,0.24)] shadow-[0_20px_40px_rgba(0,0,0,0.22)]'
          : 'border-white/10'
      }`}
    >
      <button
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-white/5"
        onClick={onToggle}
        type="button"
      >
        <div className="flex min-w-0 items-center gap-3">
          {Icon ? (
            <span className="inline-flex rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.05)] p-2.5 text-[var(--color-accent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <Icon className="h-5 w-5" />
            </span>
          ) : null}
          <span className="text-base font-semibold text-white sm:text-lg">
            {title}
          </span>
        </div>
        <ChevronDown
          className={`h-5 w-5 flex-none text-[var(--color-accent)] transition ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <Motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <p className="px-5 pb-5 text-sm leading-7 text-[var(--color-text-secondary)] sm:text-[15px]">
              {description}
            </p>
          </Motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default AccordionItem
