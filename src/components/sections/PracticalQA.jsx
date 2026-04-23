import { useState } from 'react'
import {
  ArrowLeftRight,
  Code2,
  LogOut,
  Search,
  ShieldAlert,
  TimerReset,
  Users,
  Workflow,
} from 'lucide-react'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import AccordionItem from '../ui/AccordionItem.jsx'
import CodeWindow from '../ui/CodeWindow.jsx'

const practicalItems = [
  {
    title: 'Inspecionar respostas da API',
    description:
      'Abra DevTools ou Postman e confira o que realmente chega na resposta. O problema pode não aparecer na tela, mas estar no payload.',
    icon: Search,
  },
  {
    title: 'Trocar IDs em URL e body',
    description:
      'Sempre que houver identificadores, altere valores e observe se o sistema aceita acessar recursos de outro contexto ou cliente.',
    icon: ArrowLeftRight,
  },
  {
    title: 'Testar expiração de token',
    description:
      'Confira se o token perde validade no tempo esperado e se o sistema rejeita reutilização fora da janela correta.',
    icon: TimerReset,
  },
  {
    title: 'Validar logout real',
    description:
      'Faça logout e tente repetir requests anteriores, atualizar páginas protegidas e reutilizar a sessão capturada.',
    icon: LogOut,
  },
  {
    title: 'Inserir caracteres especiais',
    description:
      'Teste filtros, campos de busca e entradas sensíveis com caracteres inesperados para identificar sinais de validação fraca ou comportamento anômalo.',
    icon: Code2,
  },
  {
    title: 'Comparar perfis',
    description:
      'Repita a mesma ação com usuários de papéis diferentes e valide se o sistema responde com limites consistentes.',
    icon: Users,
  },
  {
    title: 'Observar mensagens de erro',
    description:
      'Mensagens excessivas podem revelar estrutura interna, nomes de tabelas, campos ou tecnologias úteis para um atacante.',
    icon: ShieldAlert,
  },
  {
    title: 'Testar abuso de fluxo',
    description:
      'Volte etapas, repita requisições, ignore a interface e tente executar ações fora da ordem prevista para descobrir lógica frágil.',
    icon: Workflow,
  },
]

const payloadPreview = [
  { label: 'status', value: '200 OK', className: 'text-[var(--color-success)]' },
  { label: 'usuario', value: '"qa.teste"', className: 'text-[var(--color-accent)]' },
  { label: 'conta', value: '"10235"', className: 'text-[var(--color-warning)]' },
  { label: 'cpf', value: '"123.456.789-00"', className: 'text-[var(--color-danger)]' },
  { label: 'saldo', value: '15230.90', className: 'text-[var(--color-success)]' },
]

const tokenChecks = [
  'Login executado com token válido.',
  'Logout realizado pela interface.',
  'Mesma request repetida com o token anterior.',
  'API ainda responde 200 após logout.',
]

function PracticalQA() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="anchor-offset py-24 md:py-28" id="pratica-qa">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
          <div>
            <SectionTitle
              eyebrow="Abordagem prática"
              title="Como QA testa risco na prática"
              subtitle="Não é preciso atuar como especialista em segurança para começar. O ganho vem de incorporar abuso, contexto e validação de resposta à rotina de teste."
            />

            <div className="mt-8 rounded-[1.9rem] border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] px-6 py-5 text-base leading-8 text-white">
              Não valide apenas o que aparece na tela. Revise payload,
              autorização, sessão e resposta da API quando o fluxo é forçado.
            </div>

            <div className="mt-6 grid gap-5">
              <CodeWindow
                badge="Payload real"
                badgeTone="info"
                description="Uma resposta funcional pode entregar campos além do necessário. QA precisa revisar conteúdo, não apenas status e interface."
                eyebrow="DevTools / Response"
                title="O payload respeita o mínimo necessário?"
              >
                <div className="space-y-3 font-mono text-sm">
                  {payloadPreview.map((item) => (
                    <div className="flex items-center justify-between gap-4" key={item.label}>
                      <span className="text-slate-500">"{item.label}"</span>
                      <span className={item.className}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </CodeWindow>

              <CodeWindow
                badge="Sessão"
                badgeTone="warning"
                delay={0.08}
                description="Logout visual não encerra o risco. O teste precisa confirmar se a sessão foi realmente invalidada no back-end."
                eyebrow="Auth / Session"
                title="Expiração, reutilização e logout precisam ser validados"
              >
                <div className="space-y-3">
                  {tokenChecks.map((item, index) => (
                    <div
                      className="flex items-center gap-3 rounded-[1rem] border border-white/8 bg-[rgba(255,255,255,0.03)] px-3 py-3"
                      key={item}
                    >
                      <span
                        className={`inline-flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-semibold ${
                          index === tokenChecks.length - 1
                            ? 'bg-[rgba(235,87,87,0.12)] text-[var(--color-danger)]'
                            : 'bg-[rgba(0,194,255,0.12)] text-[var(--color-accent)]'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <span className="text-sm leading-6 text-[rgba(245,247,250,0.8)]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </CodeWindow>
            </div>

            <p className="mt-6 text-sm leading-7 text-[var(--color-text-secondary)]">
              O avanço mais importante para QA acontece quando a análise deixa
              de ser apenas funcional e passa a considerar exploração,
              exposição e impacto.
            </p>
          </div>

          <div className="space-y-4">
            {practicalItems.map((item, index) => {
              const Icon = item.icon

              return (
                <AccordionItem
                  description={item.description}
                  icon={Icon}
                  isOpen={activeIndex === index}
                  key={item.title}
                  onToggle={() =>
                    setActiveIndex((current) => (current === index ? -1 : index))
                  }
                  title={item.title}
                />
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default PracticalQA
