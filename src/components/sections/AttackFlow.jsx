import { motion as Motion } from 'framer-motion'
import {
  Database,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import {
  attackFlow,
  postExploitStages,
  qaBridgeQuestions,
} from '../../data/attackFlow.js'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'

const postExploitIcons = {
  Persistência: ShieldAlert,
  'Movimentação lateral': Workflow,
  Coleta: Database,
  'Command & Control / Exfiltração': Radar,
}

const toneMap = {
  default: {
    card:
      'border-[rgba(47,128,237,0.18)] hover:border-[rgba(0,194,255,0.28)]',
    dot: 'bg-[rgba(0,194,255,0.24)]',
    node:
      'border-[rgba(0,194,255,0.24)] text-[var(--color-accent)] shadow-[0_18px_38px_rgba(0,0,0,0.22)]',
  },
  danger: {
    card:
      'border-[rgba(235,87,87,0.22)] bg-[linear-gradient(180deg,rgba(28,10,20,0.74),rgba(8,20,40,0.9))] shadow-[0_28px_70px_rgba(0,0,0,0.24),0_0_30px_rgba(235,87,87,0.08)] hover:border-[rgba(235,87,87,0.34)]',
    dot: 'bg-[var(--color-danger)] shadow-[0_0_18px_rgba(235,87,87,0.42)]',
    node:
      'border-[rgba(235,87,87,0.28)] text-[var(--color-danger)] shadow-[0_18px_38px_rgba(0,0,0,0.22),0_0_28px_rgba(235,87,87,0.14)]',
  },
  accent: {
    card:
      'border-[rgba(0,194,255,0.24)] bg-[linear-gradient(180deg,rgba(8,30,48,0.78),rgba(7,18,36,0.9))] shadow-[0_28px_70px_rgba(0,0,0,0.24),0_0_34px_rgba(0,194,255,0.1)] hover:border-[rgba(0,194,255,0.38)]',
    dot: 'bg-[var(--color-accent)] shadow-[0_0_18px_rgba(0,194,255,0.42)]',
    node:
      'border-[rgba(0,194,255,0.32)] text-[var(--color-accent)] shadow-[0_18px_38px_rgba(0,0,0,0.22),0_0_30px_rgba(0,194,255,0.16)]',
  },
}

function AttackFlow() {
  return (
    <section className="anchor-offset py-24 md:py-28" id="ataque">
      <Container className="max-w-[1480px]">
        <SectionTitle
          eyebrow="Linha de ataque"
          title="Como um ataque acontece"
          subtitle="Entender a progressão do ataque ajuda QA a localizar onde o sistema expõe superfície, onde a falha gera impacto e onde o risco passa a atingir dados e negócio."
        />

        <div className="relative mt-14 xl:hidden">
          <div className="absolute left-5 top-3 bottom-3 w-px bg-[linear-gradient(180deg,rgba(0,194,255,0.14),rgba(0,194,255,0.72),rgba(0,194,255,0.12))] shadow-[0_0_18px_rgba(0,194,255,0.22)]" />

          <div className="space-y-5">
            {attackFlow.map((item, index) => {
              const tone = toneMap[item.tone]

              return (
                <Motion.article
                  className="relative pl-14"
                  initial={{ opacity: 0, y: 20 }}
                  key={item.step}
                  viewport={{ once: true, amount: 0.2 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: index * 0.04 }}
                >
                  <div
                    className={`absolute left-0 top-2 flex h-10 w-10 items-center justify-center rounded-full border bg-[rgba(6,18,38,0.92)] text-sm font-semibold ${tone.node}`}
                  >
                    {index + 1}
                  </div>

                  <div
                    className={`section-shell relative overflow-hidden rounded-[1.7rem] px-5 py-6 transition duration-500 hover:-translate-y-1 sm:px-6 sm:py-7 ${tone.card}`}
                  >
                    {item.tone !== 'default' ? (
                      <span className={`absolute right-5 top-5 h-2.5 w-2.5 rounded-full ${tone.dot}`} />
                    ) : null}

                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[rgba(184,197,214,0.64)]">
                      Etapa {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-white sm:text-[1.35rem]">
                      {item.step}
                    </h3>
                    <p className="mt-3 max-w-[28ch] text-sm leading-6 text-[rgba(184,197,214,0.8)]">
                      {item.description}
                    </p>
                  </div>
                </Motion.article>
              )
            })}
          </div>
        </div>

        <div className="relative mt-16 hidden xl:block">
          <div className="absolute left-[7%] right-[7%] top-10 h-[2px] bg-[linear-gradient(90deg,rgba(0,194,255,0.08),rgba(0,194,255,0.74),rgba(0,194,255,0.08))] shadow-[0_0_22px_rgba(0,194,255,0.24)]" />

          <div className="grid gap-5 xl:grid-cols-6">
            {attackFlow.map((item, index) => {
              const tone = toneMap[item.tone]

              return (
                <Motion.article
                  className="relative min-w-0 pt-24"
                  initial={{ opacity: 0, y: 18 }}
                  key={item.step}
                  viewport={{ once: true, amount: 0.2 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: index * 0.04 }}
                >
                  <div className="absolute left-1/2 top-0 -translate-x-1/2">
                    <div
                      className={`flex h-[4.85rem] w-[4.85rem] items-center justify-center rounded-full border bg-[rgba(6,18,38,0.94)] text-lg font-semibold ${tone.node}`}
                    >
                      {index + 1}
                    </div>
                  </div>

                  <div
                    className={`section-shell relative h-full min-h-[15rem] overflow-hidden rounded-[1.8rem] px-5 py-6 transition duration-500 hover:-translate-y-1 xl:px-5 xl:py-7 ${tone.card}`}
                  >
                    {item.tone !== 'default' ? (
                      <span className={`absolute right-5 top-5 h-2.5 w-2.5 rounded-full ${tone.dot}`} />
                    ) : null}

                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[rgba(184,197,214,0.64)]">
                      Etapa {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3
                      className="mt-3 min-w-0 text-[1.08rem] font-semibold leading-[1.08] text-white xl:text-[1.14rem] 2xl:text-[1.22rem]"
                      style={{ overflowWrap: 'anywhere' }}
                    >
                      {item.step}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[rgba(184,197,214,0.8)]">
                      {item.description}
                    </p>
                  </div>
                </Motion.article>
              )
            })}
          </div>
        </div>

        <div className="panel-surface relative mt-16 overflow-hidden rounded-[2.2rem] px-6 py-7 sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute right-0 top-0 h-52 w-52 bg-[radial-gradient(circle,rgba(0,194,255,0.16),transparent_68%)]" />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Pós-exploração
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-white sm:text-[2rem]">
              O que costuma acontecer depois da exploração
            </h3>
            <p className="mt-4 max-w-3xl text-[15px] leading-8 text-[var(--color-text-secondary)] sm:text-base">
              Em ataques reais, o impacto raramente termina quando a falha é
              acionada.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {postExploitStages.map((item, index) => {
                const Icon = postExploitIcons[item.title]

                return (
                  <Motion.div
                    className="section-shell glow-outline h-full rounded-[1.55rem] border-[rgba(47,128,237,0.16)] px-5 py-5"
                    initial={{ opacity: 0, y: 16 }}
                    key={item.title}
                    viewport={{ once: true, amount: 0.25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: index * 0.04 }}
                  >
                    <span className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-[var(--color-accent)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h4 className="mt-4 text-lg font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </Motion.div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="section-shell glow-outline rounded-[2rem] px-6 py-7 sm:px-7">
            <div className="inline-flex rounded-2xl border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] p-3 text-[var(--color-accent)]">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Ligação direta com QA
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white sm:text-[2rem]">
              Para QA, cada etapa vira uma pergunta de teste
            </h3>
            <p className="mt-4 text-[15px] leading-8 text-[var(--color-text-secondary)] sm:text-base">
              Quando a jornada do ataque fica clara, o teste deixa de observar
              apenas a interface e passa a investigar exposição, abuso,
              persistência e impacto real para o produto.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {qaBridgeQuestions.map((question, index) => (
              <Motion.div
                className="section-shell rounded-[1.4rem] px-4 py-4"
                initial={{ opacity: 0, y: 14 }}
                key={question}
                viewport={{ once: true, amount: 0.25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border border-[rgba(0,194,255,0.18)] bg-[rgba(0,194,255,0.08)] text-xs font-semibold text-[var(--color-accent)]">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 text-sm leading-7 text-white">
                    {question}
                  </p>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] px-6 py-5 text-center text-base font-semibold leading-8 text-white sm:text-lg">
          QA não precisa reproduzir o ataque completo. Precisa transformar cada
          etapa em pergunta de teste, evidência e risco de negócio.
        </div>
      </Container>
    </section>
  )
}

export default AttackFlow
