import {
  Activity,
  ExternalLink,
  FileSearch,
  Network,
  Radar,
  Search,
  ShieldCheck,
  Target,
  Users,
  Workflow,
} from 'lucide-react'
import { tools } from '../../data/tools.js'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import Badge from '../ui/Badge.jsx'
import Card from '../ui/Card.jsx'

const iconMap = {
  'MITRE ATT&CK': Target,
  MISP: Network,
  VirusTotal: Search,
  'Cisco Talos': Radar,
  'OWASP API Security Top 10': FileSearch,
  'OWASP ASVS': ShieldCheck,
}

const toolSignals = {
  'MITRE ATT&CK': ['táticas e técnicas', 'cenários de abuso'],
  MISP: ['indicadores', 'campanhas e contexto'],
  VirusTotal: ['arquivos e URLs', 'triagem rápida'],
  'Cisco Talos': ['reputação', 'ameaças observadas'],
  'OWASP API Security Top 10': ['foco em API', 'riscos recorrentes'],
  'OWASP ASVS': ['controles reais', 'verificação técnica'],
}

const operationalSupport = [
  {
    title: 'EDR / XDR',
    description:
      'Ferramentas que observam comportamento suspeito em endpoints e ambiente.',
    icon: Activity,
  },
  {
    title: 'SOC',
    description:
      'Times internos ou terceirizados que monitoram, investigam e respondem a sinais de ataque.',
    icon: Users,
  },
  {
    title: 'Threat Hunting',
    description:
      'Busca ativa por sinais e padrões suspeitos antes que o impacto se torne visível.',
    icon: Search,
  },
]

function ToolsSection() {
  return (
    <section className="anchor-offset py-24 md:py-28" id="ferramentas">
      <Container>
        <SectionTitle
          eyebrow="Frameworks e apoio"
          title="Frameworks e ferramentas úteis"
          subtitle="Esses recursos ajudam QA a ler a jornada do ataque, interpretar sinais de ameaça e transformar risco técnico em cenário de teste mais objetivo."
        />

        <div className="panel-surface relative mt-12 overflow-hidden rounded-[2.2rem] px-6 py-7 sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute right-0 top-0 h-52 w-52 bg-[radial-gradient(circle,rgba(0,194,255,0.16),transparent_68%)]" />

          <div className="relative grid gap-8 xl:grid-cols-[0.92fr_1.08fr] xl:items-start">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                Leitura complementar
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-white sm:text-[2rem]">
                Kill Chain e MITRE não são a mesma coisa
              </h3>
              <p className="mt-4 text-[15px] leading-8 text-[var(--color-text-secondary)] sm:text-base">
                O Cyber Kill Chain ajuda a visualizar a progressão do ataque em
                etapas. O MITRE ATT&amp;CK detalha táticas, técnicas e
                subtécnicas observadas em ataques reais.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="section-shell glow-outline rounded-[1.8rem] px-5 py-6">
                <span className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-[var(--color-warning)]">
                  <Workflow className="h-5 w-5" />
                </span>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-warning)]">
                  Kill Chain
                </p>
                <p className="mt-3 text-base font-semibold text-white">
                  Visualiza a progressão do ataque ao longo da jornada.
                </p>
              </div>

              <div className="section-shell glow-outline rounded-[1.8rem] border-[rgba(0,194,255,0.18)] px-5 py-6">
                <span className="inline-flex rounded-2xl border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] p-3 text-[var(--color-accent)]">
                  <Target className="h-5 w-5" />
                </span>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  MITRE ATT&amp;CK
                </p>
                <p className="mt-3 text-base font-semibold text-white">
                  Detalha o comportamento observado em táticas, técnicas e
                  subtécnicas.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool, index) => {
            const Icon = iconMap[tool.title]

            return (
              <Card className="h-full" delay={index * 0.06} key={tool.title}>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-[var(--color-accent)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge tone={tool.tone}>{tool.label}</Badge>
                </div>

                <h3 className="mt-5 text-2xl font-semibold text-white">
                  {tool.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {tool.summary}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {toolSignals[tool.title].map((signal) => (
                    <div
                      className="rounded-[1rem] border border-white/8 bg-[rgba(255,255,255,0.03)] px-3 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-secondary)]"
                      key={signal}
                    >
                      {signal}
                    </div>
                  ))}
                </div>

                <a
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] transition hover:text-white"
                  href={tool.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  Acessar recurso
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Card>
            )
          })}
        </div>

        <div className="mt-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Operação defensiva
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-white sm:text-[2rem]">
              Outras camadas que ajudam a entender sinais de ataque
            </h3>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {operationalSupport.map((item, index) => {
              const Icon = item.icon

              return (
                <Card className="h-full" delay={index * 0.05} key={item.title}>
                  <span className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-[var(--color-accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="mt-5 text-xl font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-[rgba(16,36,67,0.48)] px-6 py-5 text-center text-base leading-8 text-[var(--color-text-secondary)]">
          Essas referências não substituem o teste de QA, mas ampliam o
          repertório e ajudam a interpretar o comportamento do ataque com mais
          contexto técnico e operacional.
        </div>
      </Container>
    </section>
  )
}

export default ToolsSection
