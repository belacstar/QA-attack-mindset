import { Check, ShieldAlert } from 'lucide-react'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'

const expectedFlow = [
  'login funciona',
  'dashboard funciona',
  'fluxo aprovado',
]

const hiddenRisk = [
  'troca de ID',
  'acesso a outro usuário',
  'dados sensíveis expostos',
]

function ImpactSection() {
  return (
    <section className="py-24 md:py-28" id="impacto">
      <Container>
        <div className="panel-surface relative overflow-hidden rounded-[2.35rem] px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="pointer-events-none absolute inset-0 tech-grid opacity-20" />
          <div className="pointer-events-none absolute right-[-4rem] top-[-4rem] h-36 w-36 rounded-full bg-[rgba(0,194,255,0.14)] blur-3xl" />

          <div className="relative">
            <SectionTitle
              eyebrow="Zona de risco"
              title="Um sistema pode funcionar… e ainda estar vulnerável"
              subtitle="É exatamente nesse espaço entre o fluxo aprovado e o comportamento explorável que QA amplia o valor do teste com mentalidade de risco."
            />

            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              <div className="section-shell glow-outline rounded-[1.9rem] p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex rounded-2xl border border-[rgba(39,174,96,0.22)] bg-[rgba(39,174,96,0.12)] p-3 text-[var(--color-success)]">
                    <Check className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-success)]">
                      Tudo parece certo
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      A experiência aprova na superfície
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {expectedFlow.map((item, index) => (
                    <div
                      className="flex items-center gap-4 rounded-[1.2rem] border border-white/8 bg-[rgba(255,255,255,0.03)] px-4 py-4"
                      key={item}
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(39,174,96,0.24)] bg-[rgba(39,174,96,0.1)] text-sm font-semibold text-[var(--color-success)]">
                        {index + 1}
                      </span>
                      <span className="text-base font-medium text-[rgba(245,247,250,0.84)]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section-shell glow-outline rounded-[1.9rem] border-[rgba(235,87,87,0.16)] p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex rounded-2xl border border-[rgba(235,87,87,0.22)] bg-[rgba(235,87,87,0.12)] p-3 text-[var(--color-danger)]">
                    <ShieldAlert className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-danger)]">
                      Mas existe uma falha
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      O risco aparece fora do fluxo aprovado
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {hiddenRisk.map((item, index) => (
                    <div
                      className="flex items-center gap-4 rounded-[1.2rem] border border-[rgba(235,87,87,0.14)] bg-[rgba(235,87,87,0.06)] px-4 py-4"
                      key={item}
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(235,87,87,0.24)] bg-[rgba(235,87,87,0.1)] text-sm font-semibold text-[var(--color-danger)]">
                        {index + 1}
                      </span>
                      <span className="text-base font-medium text-[rgba(245,247,250,0.84)]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-[1.9rem] border border-[rgba(242,201,76,0.18)] bg-[rgba(242,201,76,0.08)] px-6 py-5 text-center text-lg font-semibold text-white">
              Fluxo funcional aprovado não garante segurança.
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ImpactSection
