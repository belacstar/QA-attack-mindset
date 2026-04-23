import { motion as Motion } from 'framer-motion'

function Card({ children, className = '', delay = 0 }) {
  const classes = [
    'section-shell glow-outline rounded-[1.9rem] p-7 transition-[transform,border-color,box-shadow,background-color] duration-500 hover:-translate-y-1.5 hover:border-[rgba(0,194,255,0.3)] hover:shadow-[0_32px_90px_rgba(0,0,0,0.32),0_0_28px_rgba(0,194,255,0.08)] sm:p-8',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Motion.div
      className={classes}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut', delay }}
    >
      {children}
    </Motion.div>
  )
}

export default Card
