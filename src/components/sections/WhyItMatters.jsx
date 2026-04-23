import { BadgeCheck, FileSearch, ShieldAlert, Wallet } from 'lucide-react'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import Card from '../ui/Card.jsx'

const items = [
  {
    title: 'Dados financeiros em risco',
    description:
      'Falhas em extratos, pagamentos, contas e dados pessoais podem gerar fraude, vazamento e perda de confiança.',
    icon: Wallet,
    accent: 'text-[var(--color-warning)]',
  },
  {
    title: 'Testes funcionais não bastam',
    description:
      'O fluxo pode passar do começo ao fim e ainda assim permitir exploração por parâmetros, payloads e rotas diretas.',
    icon: FileSearch,
    accent: 'text-[var(--color-accent)]',
  },
  {
    title: 'Falhas de autorização são críticas',
    description:
      'Trocar um ID ou acessar uma URL direta pode ser suficiente para ver ou alterar dados de outro usuário.',
    icon: ShieldAlert,
    accent: 'text-[var(--color-danger)]',
  },
  {
    title: 'Segurança como atributo de qualidade',
    description:
      'Quanto mais cedo QA observa comportamento explorável, mais valor entrega ao produto, ao negócio e ao cliente.',
    icon: BadgeCheck,
    accent: 'text-[var(--color-success)]',
  },
]

function WhyItMatters() {
  return (
    <section className="anchor-offset py-24 md:py-28" id="porque-importa">
      <Container>
        <SectionTitle
          eyebrow="Por que importa"
          title="Por que segurança importa para QA?"
          subtitle="Um sistema pode funcionar corretamente e ainda assim estar vulnerável. Em aplicações com dados financeiros e sensíveis, isso pode significar fraude, exposição de dados, acesso indevido e impacto relevante para o negócio."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon

            return (
              <Card className="h-full" delay={index * 0.08} key={item.title}>
                <div
                  className={`inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 ${item.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </Card>
            )
          })}
        </div>

        <div className="mt-8 rounded-[2rem] border border-[rgba(242,201,76,0.16)] bg-[rgba(242,201,76,0.08)] px-6 py-5 text-center text-lg font-semibold text-white shadow-[0_20px_40px_rgba(0,0,0,0.14)]">
          Fluxo funcional aprovado não garante segurança.
        </div>
      </Container>
    </section>
  )
}

export default WhyItMatters
