import { ArrowUpRight } from 'lucide-react'
import {
  mediaCredits,
  visualScenes,
} from '../../data/mediaGallery.js'
import Container from '../layout/Container.jsx'
import SectionTitle from '../layout/SectionTitle.jsx'
import ImagePanel from '../ui/ImagePanel.jsx'

function VisualContext() {
  return (
    <section className="py-20 md:py-24">
      <Container>
        <SectionTitle
          eyebrow="Contexto visual"
          title="Onde esse olhar de risco aparece na prática"
          subtitle="Do código ao rack, do time de produto aos sinais de exposição, QA ganha profundidade quando conecta comportamento funcional com contexto técnico real."
        />

        <div className="mt-12 grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-5">
            <ImagePanel
              className="h-[19rem] sm:h-[24rem]"
              delay={0}
              description={visualScenes[0].description}
              image={visualScenes[0].image}
              alt={visualScenes[0].alt}
              label={visualScenes[0].label}
              title={visualScenes[0].title}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <ImagePanel
                className="h-[17rem]"
                delay={0.06}
                description={visualScenes[1].description}
                image={visualScenes[1].image}
                alt={visualScenes[1].alt}
                label={visualScenes[1].label}
                title={visualScenes[1].title}
              />
              <ImagePanel
                className="h-[17rem]"
                delay={0.12}
                description={visualScenes[2].description}
                image={visualScenes[2].image}
                alt={visualScenes[2].alt}
                label={visualScenes[2].label}
                title={visualScenes[2].title}
              />
            </div>
          </div>

          <div className="grid gap-5">
            <ImagePanel
              className="h-[22rem] sm:h-[26rem] xl:h-full"
              delay={0.18}
              description={visualScenes[3].description}
              image={visualScenes[3].image}
              alt={visualScenes[3].alt}
              label={visualScenes[3].label}
              title={visualScenes[3].title}
            />
          </div>
        </div>

        <div className="mt-8 rounded-[1.8rem] border border-white/8 bg-[rgba(11,27,52,0.46)] px-5 py-4 text-sm leading-7 text-[var(--color-text-secondary)]">
          <span className="font-semibold text-white">Fontes visuais extras:</span>{' '}
          {mediaCredits.map((item, index) => (
            <span key={item.href}>
              <a
                className="text-[var(--color-accent)] transition hover:text-white"
                href={item.href}
                rel="noreferrer"
                target="_blank"
              >
                {item.credit}
                <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" />
              </a>
              {index < mediaCredits.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default VisualContext
