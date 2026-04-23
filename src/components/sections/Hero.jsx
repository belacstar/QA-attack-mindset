import { motion as Motion } from 'framer-motion'
import {
  ArrowRight,
  Database,
  Radar,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react'
import Container from '../layout/Container.jsx'
import Button from '../ui/Button.jsx'
import SectionBadge from '../ui/SectionBadge.jsx'

const floatingLabels = [
  {
    label: 'Auth',
    className: 'left-4 top-12 text-[var(--color-accent)] xl:left-2',
  },
  {
    label: 'IDOR',
    className: 'right-4 top-10 text-[var(--color-warning)] xl:right-2',
  },
  {
    label: 'JWT',
    className: 'left-5 top-[16rem] text-[var(--color-accent)] xl:left-3',
  },
  {
    label: 'API',
    className: 'right-5 top-[15rem] text-[var(--color-success)] xl:right-3',
  },
  {
    label: 'SQLi',
    className: 'left-6 bottom-10 text-[var(--color-danger)] xl:left-4',
  },
]

const focusCards = [
  {
    icon: ShieldCheck,
    title: 'QA com olhar de proteção',
    description:
      'Teste autenticação, sessão e autorização como quem procura a falha antes do atacante.',
  },
  {
    icon: Radar,
    title: 'Risco visível no comportamento',
    description:
      'IDs trocados, tokens persistentes e excesso de dados são sinais claros de exploração.',
  },
  {
    icon: Database,
    title: 'Dados sensíveis no centro',
    description:
      'Em sistemas financeiros, payload, CPF, saldo e histórico exigem validação explícita.',
  },
]

const codeLines = [
  [
    { text: 'GET', className: 'text-[var(--color-warning)]' },
    { text: ' /api/v1/extrato?conta=', className: 'text-slate-300' },
    { text: '10235', className: 'text-[var(--color-accent)]' },
  ],
  [
    { text: '{', className: 'text-slate-500' },
  ],
  [
    { text: '  "usuario": ', className: 'text-slate-400' },
    { text: '"maria.silva"', className: 'text-[var(--color-accent)]' },
    { text: ',', className: 'text-slate-500' },
  ],
  [
    { text: '  "conta": ', className: 'text-slate-400' },
    { text: '"10235"', className: 'text-[var(--color-warning)]' },
    { text: ',', className: 'text-slate-500' },
  ],
  [
    { text: '  "cpf": ', className: 'text-slate-400' },
    { text: '"123.456.789-00"', className: 'text-[var(--color-danger)]' },
    { text: ',', className: 'text-slate-500' },
  ],
  [
    { text: '  "saldo": ', className: 'text-slate-400' },
    { text: '15230.90', className: 'text-[var(--color-success)]' },
  ],
  [
    { text: '}', className: 'text-slate-500' },
  ],
]

function Hero() {
  return (
    <section
      className="anchor-offset relative overflow-hidden pt-36 sm:pt-40 lg:pt-44"
      id="inicio"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(circle_at_top,rgba(0,194,255,0.12),transparent_48%)]" />

      <Container>
        <div className="panel-surface relative overflow-hidden rounded-[2.4rem] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <div className="pointer-events-none absolute inset-0 tech-grid opacity-25" />
          <div className="pointer-events-none absolute left-[-4rem] top-[-4rem] h-44 w-44 rounded-full bg-[rgba(0,194,255,0.12)] blur-3xl" />
          <div className="pointer-events-none absolute bottom-[-4rem] right-[-2rem] h-56 w-56 rounded-full bg-[rgba(47,128,237,0.14)] blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(6,18,38,0.06),rgba(6,18,38,0.26)_46%,rgba(6,18,38,0.56))]" />

          <div className="relative grid gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:items-start">
            <Motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <SectionBadge>QA Attack Mindset</SectionBadge>

              <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] px-4 py-2 text-sm text-white">
                <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                <span>Qualidade também protege o sistema</span>
              </div>

              <h1 className="mt-6 max-w-[12ch] text-[2.8rem] font-semibold leading-[1.02] text-white sm:text-[3.6rem] lg:text-[4.55rem] xl:text-[5rem]">
                Pentest aplicado ao{' '}
                <span className="text-[var(--color-accent)]">QA</span> em
                sistemas web com mentalidade de{' '}
                <span className="text-[var(--color-warning)]">atacante</span> e
                foco em <span className="text-gradient">segurança</span>.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgba(245,247,250,0.82)] sm:text-lg">
                Teste autenticação, autorização, sessão e dados sensíveis com a
                visão de quem tentaria explorar o sistema, não apenas percorrer
                o fluxo previsto.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#pentest">
                  Explorar conteúdo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="#vulnerabilidades" variant="secondary">
                  Ver vulnerabilidades
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {focusCards.map((card, index) => {
                  const Icon = card.icon

                  return (
                    <Motion.div
                      className="section-shell glow-outline rounded-[1.6rem] p-5"
                      initial={{ opacity: 0, y: 18 }}
                      key={card.title}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, delay: index * 0.06 }}
                    >
                      <span className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-[var(--color-accent)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="mt-4 text-lg font-semibold text-white">
                        {card.title}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                        {card.description}
                      </p>
                    </Motion.div>
                  )
                })}
              </div>
            </Motion.div>

            <Motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.98, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
            >
              <div className="relative mx-auto max-w-[31rem] xl:max-w-[33rem]">
                <div className="pointer-events-none absolute inset-x-10 top-4 h-24 rounded-full bg-[rgba(0,194,255,0.18)] blur-3xl" />

                <div className="panel-surface relative overflow-hidden rounded-[2.2rem] p-5 sm:p-6">
                  <div className="pointer-events-none absolute inset-0 tech-grid opacity-30" />
                  <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 bg-[radial-gradient(circle,rgba(0,194,255,0.16),transparent_65%)]" />
                  <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 bg-[radial-gradient(circle,rgba(47,128,237,0.16),transparent_70%)]" />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                          Visão ofensiva
                        </p>
                        <p className="mt-2 text-2xl font-semibold text-white">
                          O fluxo pode passar e o risco continuar ali.
                        </p>
                      </div>
                      <span className="hidden rounded-full border border-[rgba(235,87,87,0.22)] bg-[rgba(235,87,87,0.1)] px-3 py-1 text-xs font-semibold text-[var(--color-danger)] sm:inline-flex">
                        Risco explorável
                      </span>
                    </div>

                    <div className="mt-6 rounded-[1.7rem] border border-[rgba(47,128,237,0.16)] bg-[rgba(4,10,22,0.88)] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-5">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-danger)]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-warning)]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)]" />
                      </div>

                      <div className="mt-4 space-y-2 font-mono text-[13px] leading-7 sm:text-sm">
                        {codeLines.map((line, index) => (
                          <div className="flex gap-4" key={index}>
                            <span className="w-5 flex-none text-right text-slate-600">
                              {index + 1}
                            </span>
                            <span className="min-w-0 flex-1">
                              {line.map((part) => (
                                <span className={part.className} key={part.text}>
                                  {part.text}
                                </span>
                              ))}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-[1.45rem] border border-[rgba(235,87,87,0.18)] bg-[rgba(235,87,87,0.08)] p-4">
                        <div className="flex items-center gap-2">
                          <ShieldAlert className="h-4 w-4 text-[var(--color-danger)]" />
                          <p className="text-sm font-semibold text-white">
                            Sinais imediatos
                          </p>
                        </div>
                        <ul className="mt-3 space-y-2 text-sm leading-6 text-[rgba(245,247,250,0.76)]">
                          <li>CPF exposto no payload</li>
                          <li>Saldo acessível fora do contexto</li>
                          <li>Regra de ownership ausente</li>
                        </ul>
                      </div>

                      <div className="rounded-[1.45rem] border border-[rgba(0,194,255,0.18)] bg-[rgba(0,194,255,0.08)] p-4">
                        <p className="text-sm font-semibold text-white">
                          Perguntas de QA
                        </p>
                        <p className="mt-3 text-sm leading-6 text-[rgba(245,247,250,0.76)]">
                          Esse retorno pertence ao usuário autenticado? O token
                          segue válido após logout? Há dados além do mínimo
                          necessário?
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative mt-4 flex flex-wrap gap-2.5 lg:hidden">
                  {floatingLabels.map((item, index) => (
                    <Motion.span
                      animate={{ y: [0, -4, 0] }}
                      className={`inline-flex rounded-full border border-white/10 bg-[rgba(255,255,255,0.05)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${item.className}`}
                      key={item.label}
                      transition={{
                        duration: 3.6,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: index * 0.18,
                      }}
                    >
                      {item.label}
                    </Motion.span>
                  ))}
                </div>

                <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
                  {floatingLabels.map((item, index) => (
                    <Motion.span
                      animate={{ y: [0, -6, 0] }}
                      className={`absolute inline-flex rounded-full border border-white/10 bg-[rgba(255,255,255,0.05)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-xl ${item.className}`}
                      key={item.label}
                      transition={{
                        duration: 3.8,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: index * 0.16,
                      }}
                    >
                      {item.label}
                    </Motion.span>
                  ))}
                </div>
              </div>
            </Motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
