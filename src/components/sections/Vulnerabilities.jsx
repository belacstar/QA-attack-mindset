import { Bug, Database, Lock, ShieldAlert } from 'lucide-react'
import { vulnerabilities } from '../../data/vulnerabilities.js'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import Badge from '../ui/Badge.jsx'
import Card from '../ui/Card.jsx'

const iconMap = {
  lock: Lock,
  shield: ShieldAlert,
  database: Database,
  bug: Bug,
}

function Vulnerabilities() {
  return (
    <section className="anchor-offset py-24 md:py-28" id="vulnerabilidades">
      <Container>
        <SectionTitle
          eyebrow="Superfícies críticas"
          title="Vulnerabilidades que QA deve observar"
          subtitle="Esses pontos aparecem com frequência em aplicações web e merecem atenção especial quando o sistema manipula autenticação, autorização e dados financeiros."
        />

        <div className="mt-12 grid gap-5 xl:grid-cols-2">
          {vulnerabilities.map((item, index) => {
            const Icon = iconMap[item.icon]

            return (
              <Card className="h-full" delay={index * 0.06} key={item.title}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-[var(--color-accent)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--color-text-secondary)]">
                        <span className="font-semibold text-white">O que é:</span>{' '}
                        {item.whatIs}
                      </p>
                    </div>
                  </div>

                  <Badge tone={item.tone}>{item.badge}</Badge>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-warning)]">
                      Exemplos
                    </p>
                    <ul className="mt-4 space-y-3">
                      {item.examples.map((example) => (
                        <li
                          className="flex items-start gap-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                          key={example}
                        >
                          <span className="mt-2 h-2 w-2 flex-none rounded-full bg-[var(--color-warning)]" />
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                      Como QA testa
                    </p>
                    <ul className="mt-4 space-y-3">
                      {item.tests.map((test) => (
                        <li
                          className="flex items-start gap-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                          key={test}
                        >
                          <span className="mt-2 h-2 w-2 flex-none rounded-full bg-[var(--color-accent)]" />
                          <span>{test}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default Vulnerabilities
