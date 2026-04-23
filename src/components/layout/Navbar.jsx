import { useEffect, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import brandMark from '../../assets/logo/QA-logo.png'
import { navLinks } from '../../data/navLinks.js'
import Container from './Container.jsx'

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18)

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const shellClassName = [
    'mt-4 flex items-center justify-between gap-4 rounded-full border px-4 py-3 transition duration-300',
    scrolled || open
      ? 'border-white/10 bg-[rgba(6,18,38,0.84)] shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl'
      : 'border-white/8 bg-[rgba(6,18,38,0.48)] backdrop-blur-md',
  ].join(' ')

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <Container>
          <div className={shellClassName}>
            <a
              className="flex min-w-0 items-center"
              href="#inicio"
              onClick={() => setOpen(false)}
            >
              <div className="h-[3.4rem] w-[10rem] flex-none overflow-hidden sm:h-[3.8rem] sm:w-[11.5rem] lg:h-[4.1rem] lg:w-[13rem]">
                <img
                  alt="Marca QA Attack Mindset"
                  className="h-full w-full object-cover object-center"
                  src={brandMark}
                />
              </div>
            </a>

            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <a
                  className="rounded-full px-4 py-2 text-sm text-[var(--color-text-secondary)] transition hover:bg-white/6 hover:text-white"
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              aria-expanded={open}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
              onClick={() => setOpen((current) => !current)}
              type="button"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open ? (
          <>
            <Motion.button
              aria-label="Fechar menu"
              className="fixed inset-0 z-40 bg-[rgba(6,18,38,0.7)] backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              type="button"
            />

            <Motion.div
              className="fixed inset-x-4 top-24 z-50 rounded-[2rem] border border-white/10 bg-[rgba(6,18,38,0.94)] p-5 shadow-[0_26px_60px_rgba(0,0,0,0.34)] backdrop-blur-2xl lg:hidden"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    className="rounded-2xl px-4 py-3 text-sm font-medium text-[var(--color-text-secondary)] transition hover:bg-white/6 hover:text-white"
                    href={link.href}
                    key={link.href}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </Motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}

export default Navbar
