import brandMark from '../../assets/logo/QA-logo.png'
import { navLinks } from '../../data/navLinks.js'
import Container from './Container.jsx'

function Footer() {
  return (
    <footer className="border-t border-white/8 py-10">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-md">
          <div className="flex items-center">
            <img
              alt="Marca QA Attack Mindset"
              className="h-auto w-[220px] object-contain sm:w-[280px]"
              src={brandMark}
            />
          </div>

          <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
            Conteúdo educativo sobre pentest aplicado ao QA em sistemas web com
            dados financeiros e sensíveis.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-sm text-[var(--color-text-secondary)]">
          <div className="flex flex-wrap gap-3">
            {navLinks.map((link) => (
              <a
                className="rounded-full border border-white/8 px-3 py-2 transition hover:border-[rgba(0,194,255,0.3)] hover:text-white"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>

          <p>
            Desenvolvido por{' '}
            <a
              className="font-semibold text-[var(--color-accent)] transition hover:text-white"
              href="https://www.linkedin.com/in/isabela-camara-"
              rel="noreferrer"
              target="_blank"
            >
              Isabela Camara Starling
            </a>
          </p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
