import { ArrowRight, ShieldAlert } from 'lucide-react'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import Card from '../ui/Card.jsx'

const mistakes = [
  {
    wrong: 'Validar apenas o fluxo aprovado',
    right: 'Testar abuso, desvio e comportamento fora da ordem prevista',
  },
  {
    wrong: 'Confiar no front-end',
    right: 'Validar regras reais na API e no back-end',
  },
  {
    wrong: 'Não testar API',
    right: 'Inspecionar payloads, headers, tokens e respostas completas',
  },
  {
    wrong: 'Ignorar erros e logs',
    right: 'Tratar mensagens anômalas como sinal de exposição e risco',
  },
]

function CommonMistakesSection() {
  return (
    <section className="py-24 md:py-28" id="erros-comuns">
      <Container>
        <SectionTitle
          eyebrow="Ajuste de mentalidade"
          title="Erros comuns de QA em segurança"
          subtitle="O ponto não é testar mais por testar. É trocar padrões que parecem suficientes por hábitos que realmente revelam risco."
        />

        <div className="mt-12 grid gap-5 xl:grid-cols-2">
          {mistakes.map((item, index) => (
            <Card className="h-full" delay={index * 0.05} key={item.wrong}>
              <div className="grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-center">
                <div className="rounded-[1.35rem] border border-[rgba(235,87,87,0.16)] bg-[rgba(235,87,87,0.08)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-danger)]">
                    Erro
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {item.wrong}
                  </p>
                </div>

                <div className="flex justify-center">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[var(--color-accent)]">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>

                <div className="rounded-[1.35rem] border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    Correto
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {item.right}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-[1.9rem] border border-[rgba(242,201,76,0.18)] bg-[rgba(242,201,76,0.08)] px-6 py-5 text-base leading-8 text-white">
          <ShieldAlert className="h-5 w-5 flex-none text-[var(--color-warning)]" />
          <span>
            Segurança em QA não depende de ferramenta isolada. Depende de
            perguntas melhores, revisão de respostas e validação além da
            interface.
          </span>
        </div>
      </Container>
    </section>
  )
}

export default CommonMistakesSection
