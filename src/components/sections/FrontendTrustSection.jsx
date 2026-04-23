import { Server, ShieldAlert } from 'lucide-react'
import Container from '../layout/Container.jsx'

const frontEndSignals = ['botão escondido', 'menu oculto', 'rota não exibida']
const backEndControls = [
  'permissão validada',
  'recurso protegido',
  'resposta negada corretamente',
]

function FrontendTrustSection() {
  return (
    <section className="py-24 md:py-28">
      <Container>
        <div className="panel-surface relative overflow-hidden rounded-[2.35rem] px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="pointer-events-none absolute inset-0 tech-grid opacity-20" />
          <div className="pointer-events-none absolute left-[-3rem] top-[-3rem] h-40 w-40 rounded-full bg-[rgba(235,87,87,0.14)] blur-3xl" />
          <div className="pointer-events-none absolute bottom-[-4rem] right-[-2rem] h-48 w-48 rounded-full bg-[rgba(0,194,255,0.14)] blur-3xl" />

          <div className="relative grid gap-8 xl:grid-cols-[0.94fr_1.06fr] xl:items-start">
            <div className="max-w-2xl">
              <div className="inline-flex rounded-2xl border border-[rgba(235,87,87,0.18)] bg-[rgba(235,87,87,0.08)] p-3 text-[var(--color-danger)]">
                <ShieldAlert className="h-5 w-5" />
              </div>

              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-danger)]">
                Fronteira de confiança
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.08] text-white sm:text-4xl lg:text-[3rem]">
                Front-end não é a camada de confiança
              </h2>
              <p className="mt-5 text-[15px] leading-8 text-[var(--color-text-secondary)] sm:text-lg">
                Esconder botão, ocultar menu ou limitar visualmente uma ação no
                front-end não protege o sistema. As validações reais de
                autenticação, autorização e regras de negócio precisam acontecer
                no back-end.
              </p>

              <div className="mt-6 rounded-[1.8rem] border border-[rgba(235,87,87,0.18)] bg-[rgba(235,87,87,0.08)] px-5 py-5">
                <p className="text-lg font-semibold text-white">
                  Se o back-end não valida, o sistema continua vulnerável.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="section-shell glow-outline rounded-[1.9rem] px-5 py-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-warning)]">
                  No front-end
                </p>
                <ul className="mt-6 space-y-3">
                  {frontEndSignals.map((item) => (
                    <li
                      className="flex items-start gap-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                      key={item}
                    >
                      <span className="mt-2 h-2 w-2 flex-none rounded-full bg-[var(--color-warning)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="section-shell glow-outline rounded-[1.9rem] border-[rgba(0,194,255,0.18)] px-5 py-6">
                <div className="inline-flex rounded-2xl border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] p-3 text-[var(--color-accent)]">
                  <Server className="h-5 w-5" />
                </div>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  No back-end
                </p>
                <ul className="mt-6 space-y-3">
                  {backEndControls.map((item) => (
                    <li
                      className="flex items-start gap-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                      key={item}
                    >
                      <span className="mt-2 h-2 w-2 flex-none rounded-full bg-[var(--color-accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default FrontendTrustSection
