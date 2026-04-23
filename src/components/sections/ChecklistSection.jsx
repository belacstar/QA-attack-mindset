import {
  ArrowLeftRight,
  LogOut,
  Search,
  ShieldCheck,
  TriangleAlert,
  Users,
} from 'lucide-react'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import Card from '../ui/Card.jsx'

const checklistItems = [
  {
    title: 'Testar troca de ID',
    description:
      'Altere parâmetros, rotas e bodies para confirmar se o recurso realmente pertence ao usuário.',
    icon: ArrowLeftRight,
  },
  {
    title: 'Validar token',
    description:
      'Confira expiração, escopo, reutilização e comportamento após timeout ou mudança de contexto.',
    icon: ShieldCheck,
  },
  {
    title: 'Testar logout',
    description:
      'Depois de sair da aplicação, repita requests e páginas protegidas para garantir invalidação real.',
    icon: LogOut,
  },
  {
    title: 'Revisar API',
    description:
      'Observe campos retornados, cabeçalhos, erros e dados extras que a interface não exibe.',
    icon: Search,
  },
  {
    title: 'Comparar perfis',
    description:
      'Execute a mesma ação com papéis diferentes e valide se os limites continuam consistentes.',
    icon: Users,
  },
  {
    title: 'Observar erros',
    description:
      'Mensagens detalhadas demais podem expor estrutura interna, stack trace e pistas úteis para abuso.',
    icon: TriangleAlert,
  },
]

function ChecklistSection() {
  return (
    <section className="py-24 md:py-28" id="checklist-qa">
      <Container>
        <SectionTitle
          eyebrow="Rotina essencial"
          title="Checklist essencial para QA"
          subtitle="Uma rotina curta e repetível já revela falhas importantes em autenticação, autorização e exposição indevida de dados."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {checklistItems.map((item, index) => {
            const Icon = item.icon

            return (
              <Card className="h-full" delay={index * 0.05} key={item.title}>
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex rounded-2xl border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] p-3 text-[var(--color-accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-[var(--color-text-secondary)]">
                    {index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </Card>
            )
          })}
        </div>

        <div className="mt-8 rounded-[1.9rem] border border-[rgba(39,174,96,0.18)] bg-[rgba(39,174,96,0.08)] px-6 py-5 text-center text-lg font-semibold text-white">
          Validações curtas costumam revelar falhas relevantes.
        </div>
      </Container>
    </section>
  )
}

export default ChecklistSection
