import { useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { CircleX, RotateCcw, Sparkles } from 'lucide-react'
import { quiz } from '../../data/quiz.js'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import Button from '../ui/Button.jsx'
import QuizOption from '../ui/QuizOption.jsx'

const initialAnswers = Array(quiz.length).fill(null)
const optionLetters = ['A', 'B', 'C', 'D', 'E']

function getScoreMessage(score) {
  if (score === 5) {
    return 'Você já lê o sistema com forte mentalidade de risco.'
  }

  if (score >= 4) {
    return 'Você já enxerga risco com maturidade e está perto de uma rotina muito consistente.'
  }

  if (score >= 2) {
    return 'Bom caminho. O próximo salto é transformar atenção em hábito recorrente de teste.'
  }

  return 'É hora de ir além do fluxo aprovado e testar com mais foco em abuso e exposição.'
}

function QuizSection() {
  const [answers, setAnswers] = useState(initialAnswers)
  const [currentIndex, setCurrentIndex] = useState(0)

  const currentQuestion = quiz[currentIndex]
  const currentAnswer = answers[currentIndex]
  const answeredCount = answers.filter(Boolean).length
  const isFinished = answers.every(Boolean)
  const score = answers.reduce((total, answer, index) => {
    return total + (answer === quiz[index].correctAnswer ? 1 : 0)
  }, 0)
  const isCurrentCorrect = currentAnswer === currentQuestion.correctAnswer

  const handleSelect = (option) => {
    if (currentAnswer) {
      return
    }

    setAnswers((previous) => {
      const next = [...previous]
      next[currentIndex] = option
      return next
    })
  }

  const handleNext = () => {
    if (currentIndex < quiz.length - 1) {
      setCurrentIndex((value) => value + 1)
    }
  }

  const handleRestart = () => {
    setAnswers([...initialAnswers])
    setCurrentIndex(0)
  }

  return (
    <section className="anchor-offset py-24 md:py-28" id="quiz">
      <Container>
        <SectionTitle
          align="center"
          eyebrow="Teste seu olhar"
          title="Quiz"
          subtitle="Cinco perguntas para reforçar pentest, autorização, exposição de dados e mentalidade de risco no dia a dia do QA."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="section-shell glow-outline rounded-[2rem] p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex rounded-2xl border border-[rgba(0,194,255,0.16)] bg-[rgba(0,194,255,0.08)] p-3 text-[var(--color-accent)]">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  Progresso
                </p>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  Aprender risco também é praticar decisão.
                </p>
              </div>
            </div>

            <p className="mt-8 text-5xl font-semibold text-white">
              {answeredCount}
              <span className="text-lg text-[var(--color-text-secondary)]">
                /{quiz.length}
              </span>
            </p>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/6">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-primary),var(--color-accent))]"
                style={{ width: `${(answeredCount / quiz.length) * 100}%` }}
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {quiz.map((item, index) => {
                const answered = Boolean(answers[index])
                const correct = answers[index] === item.correctAnswer

                return (
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold ${
                      answered
                        ? correct
                          ? 'border-[rgba(39,174,96,0.24)] bg-[rgba(39,174,96,0.12)] text-[var(--color-success)]'
                          : 'border-[rgba(235,87,87,0.24)] bg-[rgba(235,87,87,0.12)] text-[var(--color-danger)]'
                        : 'border-white/10 bg-white/5 text-[var(--color-text-secondary)]'
                    }`}
                    key={item.question}
                  >
                    {index + 1}
                  </span>
                )
              })}
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-white/8 bg-[rgba(255,255,255,0.03)] p-5">
              <p className="text-sm font-semibold text-white">Leitura esperada</p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                Boas respostas aqui indicam que você já diferencia interface,
                autorização, payload e comportamento explorável.
              </p>
            </div>
          </div>

          <div className="section-shell glow-outline rounded-[2rem] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                Questão {currentIndex + 1}
              </p>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Feedback imediato após a escolha
              </p>
            </div>

            <AnimatePresence mode="wait">
              <Motion.div
                key={currentQuestion.question}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="mt-6 text-2xl font-semibold text-white sm:text-[2rem]">
                  {currentQuestion.question}
                </h3>

                <div className="mt-8 grid gap-3">
                  {currentQuestion.options.map((option, index) => (
                    <QuizOption
                      disabled={Boolean(currentAnswer)}
                      isCorrect={
                        currentAnswer && option === currentQuestion.correctAnswer
                      }
                      isWrong={
                        currentAnswer &&
                        option === currentAnswer &&
                        option !== currentQuestion.correctAnswer
                      }
                      key={option}
                      onClick={() => handleSelect(option)}
                      prefix={optionLetters[index]}
                      revealed={Boolean(currentAnswer)}
                      selected={currentAnswer === option}
                    >
                      {option}
                    </QuizOption>
                  ))}
                </div>

                {currentAnswer ? (
                  <Motion.div
                    className={`mt-6 rounded-[1.5rem] border p-5 ${
                      isCurrentCorrect
                        ? 'border-[rgba(39,174,96,0.22)] bg-[rgba(39,174,96,0.08)]'
                        : 'border-[rgba(235,87,87,0.22)] bg-[rgba(235,87,87,0.08)]'
                    }`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex rounded-full p-2 ${
                          isCurrentCorrect
                            ? 'bg-[rgba(39,174,96,0.12)] text-[var(--color-success)]'
                            : 'bg-[rgba(235,87,87,0.12)] text-[var(--color-danger)]'
                        }`}
                      >
                        {isCurrentCorrect ? (
                          <Sparkles className="h-4 w-4" />
                        ) : (
                          <CircleX className="h-4 w-4" />
                        )}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {isCurrentCorrect ? 'Resposta certa' : 'Resposta errada'}
                        </p>
                        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                          Correto: {currentQuestion.correctAnswer}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                      {currentQuestion.insight}
                    </p>
                  </Motion.div>
                ) : null}
              </Motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap gap-3">
              {!isFinished ? (
                <Button
                  disabled={!currentAnswer}
                  onClick={handleNext}
                  variant={currentAnswer ? 'primary' : 'ghost'}
                >
                  {currentIndex === quiz.length - 1
                    ? 'Ver resultado'
                    : 'Próxima pergunta'}
                </Button>
              ) : (
                <Button onClick={handleRestart} variant="secondary">
                  <RotateCcw className="h-4 w-4" />
                  Refazer quiz
                </Button>
              )}
            </div>
          </div>
        </div>

        {isFinished ? (
          <Motion.div
            className="mt-8 rounded-[2rem] border border-[rgba(39,174,96,0.18)] bg-[rgba(39,174,96,0.08)] px-6 py-7 text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-success)]">
              Score final
            </p>
            <p className="mt-4 text-4xl font-semibold text-white">
              {score} de {quiz.length}
            </p>
            <p className="mt-4 text-lg font-semibold text-white">
              {getScoreMessage(score)}
            </p>
            <p className="mt-4 text-base leading-8 text-[var(--color-text-secondary)]">
              Quanto mais o QA entende risco e abuso, mais valor ele entrega ao
              produto e ao negócio.
            </p>
          </Motion.div>
        ) : null}
      </Container>
    </section>
  )
}

export default QuizSection
