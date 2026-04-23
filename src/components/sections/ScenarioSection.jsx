import { ShieldAlert } from 'lucide-react'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import Badge from '../ui/Badge.jsx'
import Card from '../ui/Card.jsx'
import CodeWindow from '../ui/CodeWindow.jsx'

const failures = [
  'A API não valida se a conta pertence ao usuário autenticado.',
  'Ao trocar o número da conta, um usuário acessa dados de outro cliente.',
  'A resposta inclui CPF, saldo e histórico completo além do necessário.',
  'Sessão ou token seguem reutilizáveis após o encerramento do fluxo.',
  'Em contexto financeiro, a falha amplia risco de fraude e exposição regulatória.',
]

const detections = [
  'Repetir a mesma requisição com outro número de conta.',
  'Comparar o retorno entre perfis e usuários distintos.',
  'Verificar se o payload entrega dados além do mínimo necessário.',
  'Testar se o token continua válido após logout ou timeout.',
  'Reportar como falha de autorização com exposição indevida de dados.',
]

function ScenarioSection() {
  return (
    <section className="py-24 md:py-28">
      <Container>
        <SectionTitle
          eyebrow="Cenário realista"
          title="Exemplo prático em sistema financeiro"
          subtitle="Um sistema financeiro exibe extrato bancário por meio do endpoint abaixo. O fluxo parece correto, mas a combinação entre falha de autorização, exposição de dados e reutilização de sessão cria um risco relevante para o negócio."
        />

        <div className="mt-12 grid items-start gap-6 xl:grid-cols-[0.88fr_1.12fr]">
          <div className="grid content-start gap-5">
            <Card>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold text-white">
                  Onde está a falha
                </h3>
                <Badge tone="danger">Autorização e dados</Badge>
              </div>

              <ul className="mt-6 space-y-4">
                {failures.map((item) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                    key={item}
                  >
                    <span className="mt-2 h-2 w-2 flex-none rounded-full bg-[var(--color-danger)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card delay={0.08}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold text-white">
                  Como QA identifica
                </h3>
                <Badge tone="info">Validação objetiva</Badge>
              </div>

              <ul className="mt-6 space-y-4">
                {detections.map((item) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                    key={item}
                  >
                    <span className="mt-2 h-2 w-2 flex-none rounded-full bg-[var(--color-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <CodeWindow
            badge="Falha crítica de autorização / IDOR"
            badgeTone="danger"
            description="O endpoint responde corretamente do ponto de vista funcional, mas expõe dados financeiros a quem não deveria e mantém risco mesmo após o fluxo aparente terminar."
            eyebrow="Exemplo de API"
            title="GET /api/v1/extrato?conta=10235"
          >
            <pre className="overflow-x-auto font-mono text-sm leading-7 text-slate-300">
              <code>
                {'{\n'}
                {'  '}
                <span className="text-slate-500">"conta"</span>
                {': '}
                <span className="text-[var(--color-warning)]">"10235"</span>
                {',\n'}
                {'  '}
                <span className="text-slate-500">"nome"</span>
                {': '}
                <span className="text-[var(--color-accent)]">"João Silva"</span>
                {',\n'}
                {'  '}
                <span className="text-slate-500">"cpf"</span>
                {': '}
                <span className="text-[var(--color-danger)]">
                  "123.456.789-00"
                </span>
                {',\n'}
                {'  '}
                <span className="text-slate-500">"saldo"</span>
                {': '}
                <span className="text-[var(--color-success)]">15230.90</span>
                {'\n'}
                {'}'}
              </code>
            </pre>

            <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-[1.1rem] border border-[rgba(235,87,87,0.16)] bg-[rgba(235,87,87,0.08)] px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-danger)]">
                  Acesso indevido
                </p>
                <p className="mt-2 text-sm leading-6 text-white">
                  A conta 10235 pode ser consultada fora do contexto do usuário.
                </p>
              </div>

              <div className="rounded-[1.1rem] border border-[rgba(242,201,76,0.16)] bg-[rgba(242,201,76,0.08)] px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-warning)]">
                  Exposição de dados
                </p>
                <p className="mt-2 text-sm leading-6 text-white">
                  O payload entrega CPF, saldo e histórico além do necessário
                  para a tela.
                </p>
              </div>

              <div className="rounded-[1.1rem] border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  Reutilização de sessão
                </p>
                <p className="mt-2 text-sm leading-6 text-white">
                  Se a sessão ou o token persistirem após logout, o risco
                  continua ativo.
                </p>
              </div>

              <div className="rounded-[1.1rem] border border-[rgba(39,174,96,0.16)] bg-[rgba(39,174,96,0.08)] px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-success)]">
                  Impacto financeiro
                </p>
                <p className="mt-2 text-sm leading-6 text-white">
                  Em sistemas financeiros, esse tipo de falha afeta cliente,
                  confiança e exposição regulatória.
                </p>
              </div>
            </div>
          </CodeWindow>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-[1.9rem] border border-[rgba(235,87,87,0.18)] bg-[rgba(235,87,87,0.08)] px-6 py-5 text-base leading-8 text-white">
          <ShieldAlert className="mt-1 h-5 w-5 flex-none text-[var(--color-danger)]" />
          <div>
            <p>
              Esse é o tipo de falha em que o sistema aparenta funcionar, mas a
              segurança falha de forma crítica.
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[rgba(255,255,255,0.78)]">
              Esse tipo de falha pode passar em um fluxo funcional superficial e
              ainda assim representar um risco grave de negócio.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ScenarioSection
