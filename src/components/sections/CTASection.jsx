import { ArrowRight, ChevronUp } from 'lucide-react'
import Container from '../layout/Container.jsx'
import Button from '../ui/Button.jsx'

function CTASection() {
  return (
    <section className="py-24 md:py-28">
      <Container>
        <div className="panel-surface relative overflow-hidden rounded-[2.25rem] p-8 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-12 top-8 h-48 w-48 rounded-full bg-[rgba(0,194,255,0.12)] blur-3xl" />
          <div className="pointer-events-none absolute left-0 bottom-0 h-48 w-48 rounded-full bg-[rgba(47,128,237,0.12)] blur-3xl" />

          <div className="relative max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Próximo passo
            </p>
            <h2 className="mt-5 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
              QA com visão de segurança entrega mais valor
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--color-text-secondary)] sm:text-lg">
              Validar somente o fluxo aprovado não é suficiente. Em sistemas
              web com dados sensíveis, qualidade também significa proteger
              autenticação, autorização, dados e comportamento do sistema
              diante de abuso.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#vulnerabilidades">
                Revisar vulnerabilidades
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#inicio" variant="secondary">
                Voltar ao topo
                <ChevronUp className="h-4 w-4" />
              </Button>
            </div>

            <p className="mt-6 text-sm leading-7 text-[var(--color-text-secondary)]">
              Pequenas mudanças na mentalidade de teste geram grande impacto na
              qualidade real do software.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default CTASection
