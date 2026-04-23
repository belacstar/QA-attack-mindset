import { HardDrive, Mail, Users } from 'lucide-react'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import Card from '../ui/Card.jsx'

const initialAccessVectors = [
  {
    title: 'Phishing e Smishing',
    description:
      'Links e mensagens maliciosas continuam sendo vetores comuns de entrada.',
    icon: Mail,
  },
  {
    title: 'Mídia removível e acesso físico',
    description:
      'Pendrives, dispositivos USB e acesso físico ao ambiente também podem comprometer sistemas.',
    icon: HardDrive,
  },
  {
    title: 'Abuso de confiança',
    description:
      'O atacante pode se passar por usuário, fornecedor ou colaborador para obter acesso inicial.',
    icon: Users,
  },
]

function AttackNotOnlyCode() {
  return (
    <section className="py-24 md:py-28">
      <Container>
        <SectionTitle
          eyebrow="Acesso inicial"
          title="Ataque não começa só no código"
          subtitle="Muitas invasões não começam com uma falha técnica sofisticada, mas com acesso inicial obtido por engenharia social, confiança indevida ou exposição operacional."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {initialAccessVectors.map((item, index) => {
            const Icon = item.icon

            return (
              <Card className="h-full" delay={index * 0.05} key={item.title}>
                <span className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-[var(--color-accent)]">
                  <Icon className="h-5 w-5" />
                </span>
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

        <div className="mt-8 rounded-[1.9rem] border border-[rgba(242,201,76,0.18)] bg-[rgba(242,201,76,0.08)] px-6 py-5 text-center text-base leading-8 text-white">
          Acesso inicial pode parecer rotina legítima antes de qualquer
          exploração técnica mais evidente.
        </div>
      </Container>
    </section>
  )
}

export default AttackNotOnlyCode
