import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, Users, Globe } from 'lucide-react'
import './Home.css'

const pillars = [
  {
    icon: <Leaf size={28} />,
    title: 'Meio Ambiente',
    desc: 'Defesa do Cerrado, biodiversidade e comunidades tradicionais que vivem em harmonia com a natureza.',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 20h9M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>,
    title: 'Arte & Cultura',
    desc: 'Expressões artísticas que traduzem a riqueza do bioma brasileiro e fortalecem identidades locais.',
  },
  {
    icon: <Users size={28} />,
    title: 'Comunidade',
    desc: 'Intercâmbios, grupos e comissões que tecem redes de cooperação e ação coletiva.',
  },
  {
    icon: <Globe size={28} />,
    title: 'Parcerias',
    desc: 'Convênios com entidades afins para ampliar o impacto de nossas iniciativas.',
  },
]

export default function Home() {
  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg">
          <svg className="hero__orb hero__orb--1" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="200" r="200" fill="rgba(82,183,136,0.07)" />
          </svg>
          <svg className="hero__orb hero__orb--2" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
            <circle cx="150" cy="150" r="150" fill="rgba(201,169,110,0.06)" />
          </svg>
          <div className="hero__dots" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="hero__dot" style={{ animationDelay: `${i * 0.18}s` }} />
            ))}
          </div>
        </div>

        <div className="hero__content fade-up-1">
          <span className="hero__eyebrow">Brasília · DF · Cerrado</span>
          <h1 className="hero__title">
            Uma bolha de<br />
            <em>cultura, arte</em><br />
            e natureza
          </h1>
          <p className="hero__lead fade-up-2">
            Somos uma entidade que une expressão artística, consciência ambiental e
            ação comunitária para defender o Cerrado e construir um Brasil mais
            equilibrado com sua própria natureza.
          </p>
          <div className="hero__actions fade-up-3">
            <Link to="/manifesto" className="btn btn--primary">
              Leia o Manifesto <ArrowRight size={16} />
            </Link>
            <Link to="/contato" className="btn btn--outline">
              Fale conosco
            </Link>
          </div>
        </div>

        <div className="hero__visual fade-up-4" aria-hidden="true">
          <svg viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg" className="hero__cerrado-art">
            <circle cx="180" cy="180" r="160" fill="none" stroke="rgba(82,183,136,0.18)" strokeWidth="1" strokeDasharray="6 4" />
            <circle cx="180" cy="180" r="120" fill="none" stroke="rgba(82,183,136,0.12)" strokeWidth="1" />
            <circle cx="180" cy="180" r="80" fill="rgba(82,183,136,0.06)" />
            <circle cx="180" cy="180" r="8" fill="var(--verde-claro)" opacity="0.7" />
            {[0,60,120,180,240,300].map((deg, i) => {
              const r = 120, a = deg * Math.PI / 180
              const x = 180 + r * Math.cos(a), y = 180 + r * Math.sin(a)
              return <g key={i}>
                <line x1="180" y1="180" x2={x} y2={y} stroke="rgba(82,183,136,0.2)" strokeWidth="0.8" />
                <circle cx={x} cy={y} r="5" fill="var(--terra)" opacity="0.6" />
              </g>
            })}
            <text x="180" y="185" textAnchor="middle" fontFamily="Georgia,serif" fontSize="13" fill="rgba(45,106,79,0.5)" fontStyle="italic">Cerrado</text>
          </svg>
        </div>
      </section>

      {/* Pillars */}
      <section className="pillars">
        <div className="pillars__inner">
          <div className="pillars__header">
            <span className="section-eyebrow">O que fazemos</span>
            <h2>Nossos pilares</h2>
          </div>
          <div className="pillars__grid">
            {pillars.map((p, i) => (
              <div className="pillar-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="pillar-card__icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote section */}
      <section className="quote-section">
        <div className="quote-section__inner">
          <blockquote>
            <p>
              "O Cerrado e o Brasil clamam por respeito. Que possamos unir
              arte, cultura e ecologia para construir um país que floresça
              em equilíbrio com sua própria natureza."
            </p>
            <cite>— Manifesto da A Bolha Cultura e Meio Ambiente</cite>
          </blockquote>
          <Link to="/manifesto" className="btn btn--primary">
            Leia o manifesto completo <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-section__inner">
          <h2>Faça parte desta bolha</h2>
          <p>Acompanhe nossa agenda de eventos, oficinas, exposições e campanhas ambientais.</p>
          <div className="cta-section__actions">
            <Link to="/agenda" className="btn btn--primary">Ver agenda</Link>
            <Link to="/contato" className="btn btn--outline-light">Entrar em contato</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
