import { ExternalLink } from 'lucide-react'
import './Parcerias.css'

const partners = [
  { name: 'Instituto Cerrado Vivo', tipo: 'Rede de Cooperação', desc: 'Articulação de entidades para proteção e pesquisa do bioma Cerrado.' },
  { name: 'Casa de Cultura de Taguatinga', tipo: 'Convênio Cultural', desc: 'Espaço parceiro para realização de oficinas, exposições e eventos culturais.' },
  { name: 'Coletivo Arte & Terra', tipo: 'Parceria Artística', desc: 'Coletivo de artistas visuais com foco em arte ambiental e identidade territorial.' },
  { name: 'Rede Cidades Sustentáveis – DF', tipo: 'Rede de Cooperação', desc: 'Rede que promove políticas públicas voltadas à sustentabilidade urbana no Distrito Federal.' },
  { name: 'Universidade de Brasília – UnB', tipo: 'Parceria Acadêmica', desc: 'Cooperação com grupos de pesquisa em ecologia, cultura popular e ciências ambientais.' },
  { name: 'Fundo Nacional de Cultura', tipo: 'Apoio Institucional', desc: 'Financiamento de projetos culturais com impacto ambiental e social.' },
]

export default function Parcerias() {
  return (
    <main className="parcerias">
      <div className="page-hero page-hero--terra">
        <div className="page-hero__inner">
          <span className="section-eyebrow">Redes e convênios</span>
          <h1>Parcerias</h1>
        </div>
        <div className="page-hero__wave" aria-hidden="true">
          <svg viewBox="0 0 500 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,30 Q125,70 250,30 Q375,-10 500,30 L500,80 L0,80 Z" fill="var(--creme)" />
          </svg>
        </div>
      </div>

      <section className="parcerias__content">
        <div className="parcerias__inner">
          <p className="parcerias__intro">
            A A Bolha acredita na força das redes. Conheça as entidades afins, convênios
            e cooperações que ampliam nosso impacto.
          </p>

          <div className="parcerias__grid">
            {partners.map((p, i) => (
              <div className="parceria-card" key={i}>
                <div className="parceria-card__header">
                  <div>
                    <span className="parceria-card__tipo">{p.tipo}</span>
                    <h3>{p.name}</h3>
                  </div>
                  <ExternalLink size={16} className="parceria-card__icon" />
                </div>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="parcerias__intercambio">
            <h2>Intercâmbio com outras entidades</h2>
            <p>
              A A Bolha mantém intercâmbio ativo com entidades culturais, ambientais e
              comunitárias de Brasília e do Brasil. Se sua organização tem afinidade com
              nossa missão, entre em contato — juntos somos mais fortes.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
