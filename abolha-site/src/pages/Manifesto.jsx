import './Manifesto.css'

const paragraphs = [
  `O Cerrado, coração pulsante do Brasil, é mais do que um bioma: é berço de águas, guardião da biodiversidade e símbolo da resistência da vida em condições adversas. Suas árvores retorcidas, suas flores coloridas e sua fauna singular revelam a força da natureza em sua forma mais autêntica.`,
  `Defender o Cerrado é defender a vida. É proteger as nascentes que alimentam os grandes rios brasileiros, é garantir o equilíbrio climático e é preservar culturas tradicionais que aprenderam a viver em harmonia com esse território.`,
  `O Brasil, país de dimensões continentais, carrega em sua diversidade natural uma responsabilidade global. Amazônia, Cerrado, Caatinga, Pantanal, Mata Atlântica e Pampa: cada bioma é um patrimônio da humanidade. A destruição de qualquer parte dessa riqueza é uma ferida que sangra não apenas em nosso solo, mas em todo o planeta.`,
]

const affirmations = [
  'Preservar o Cerrado é garantir água para milhões de brasileiros.',
  'Defender a biodiversidade é proteger o futuro das próximas gerações.',
  'Valorizar comunidades locais é reconhecer saberes ancestrais e práticas sustentáveis.',
  'Combater o desmatamento é assumir nosso papel como guardiões da vida.',
]

export default function Manifesto() {
  return (
    <main className="manifesto">
      <div className="manifesto__hero">
        <div className="manifesto__hero-inner">
          <span className="section-eyebrow">Quem somos</span>
          <h1>Manifesto</h1>
          <p className="manifesto__subtitle">
            A Bolha Cultura e Meio Ambiente
          </p>
        </div>
        <div className="manifesto__hero-deco" aria-hidden="true">
          <svg viewBox="0 0 500 120" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,40 Q125,90 250,40 Q375,-10 500,40 L500,120 L0,120 Z" fill="var(--creme)" />
          </svg>
        </div>
      </div>

      <article className="manifesto__body">
        <div className="manifesto__text">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="manifesto__affirmations">
          <p className="manifesto__por-isso">Por isso, a A Bolha Cultura e Meio Ambiente afirma:</p>
          <ul>
            {affirmations.map((a, i) => (
              <li key={i}>
                <span className="manifesto__bullet">◆</span>
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="manifesto__closing">
          <p>
            O Cerrado e o Brasil clamam por respeito. Este manifesto da A Bolha
            Cultura e Meio Ambiente é um chamado à consciência, à ação e à esperança.
            Que possamos unir arte, cultura e ecologia para construir um país que
            floresça em equilíbrio com sua própria natureza.
          </p>
        </div>
      </article>
    </main>
  )
}
