import { Link } from 'react-router-dom'
import { Calendar, Clock, Share2, ChevronRight } from 'lucide-react'
import './NoticiaTagua.css'

export default function NoticiaTagua() {
  return (
    <main className="g1-article">

      {/* Breadcrumb */}
      <div className="g1-breadcrumb">
        <div className="g1-breadcrumb__inner">
          <Link to="/">A Bolha</Link>
          <ChevronRight size={12} />
          <Link to="/noticias">Cultura</Link>
          <ChevronRight size={12} />
          <span>Tagua Rock 2026</span>
        </div>
      </div>

      <div className="g1-article__layout">
        <article className="g1-article__main">

          {/* Category tag */}
          <div className="g1-article__category">
            <span className="g1-cat-tag">🎸 Música &amp; Cultura</span>
            <span className="g1-cat-tag g1-cat-tag--rock">Rock Autoral · DF</span>
          </div>

          {/* Headline */}
          <h1 className="g1-article__headline">
            Tagua Rock 2026: segunda edição do festival celebra a cena autoral de Taguatinga no dia 27 de junho
          </h1>

          {/* Subheadline / summary */}
          <p className="g1-article__summary">
            Com a missão de fortalecer o rock produzido no Distrito Federal, o festival reafirma que
            a torcida pode mudar de camisa — mas quem vive o rock sabe onde é o seu lugar.
          </p>

          {/* Meta bar */}
          <div className="g1-article__meta-bar">
            <div className="g1-article__meta-left">
              <div className="g1-article__author">
                <div className="g1-article__author-avatar">AB</div>
                <div>
                  <span className="g1-article__author-name">A Bolha Cultura e Meio Ambiente</span>
                  <span className="g1-article__author-role">Comunicação Institucional</span>
                </div>
              </div>
            </div>
            <div className="g1-article__meta-right">
              <span className="g1-article__date"><Calendar size={13} /> 02 jun. 2026</span>
              <span className="g1-article__read-time"><Clock size={13} /> 3 min de leitura</span>
            </div>
          </div>

          <div className="g1-article__divider" />

          {/* Featured banner */}
          <div className="g1-article__featured-banner">
            <div className="g1-article__banner-content">
              <div className="g1-article__banner-text">
                <p className="g1-article__banner-label">SAVE THE DATE</p>
                <p className="g1-article__banner-date">27.06.2026</p>
                <p className="g1-article__banner-sub">Taguatinga · Brasília/DF</p>
              </div>
              <div className="g1-article__banner-title">
                TAGUA<br /><strong>ROCK</strong>
              </div>
            </div>
            <p className="g1-article__banner-caption">
              Atrações e programação completa serão divulgadas em breve. 🤘
            </p>
          </div>

          {/* Article body */}
          <div className="g1-article__body">
            <p>
              A torcida pode até mudar de camisa, mas quem vive o rock sabe onde é o seu lugar.
              No dia <strong>27 de junho</strong>, Taguatinga volta a ser palco de uma grande celebração
              da música autoral, da cultura independente e da força das bandas da nossa cidade.
            </p>

            <p>
              O <strong>Tagua Rock 2026</strong> chega para sua segunda edição com a missão de
              fortalecer a cena local, valorizar artistas do Distrito Federal e mostrar que o rock
              produzido aqui tem identidade, qualidade e muito a dizer.
            </p>

            <blockquote className="g1-article__blockquote">
              <p>
                "Quem esteve presente no ano passado sabe: não é apenas um festival. É um encontro
                da cena, dos artistas, dos fãs e de todos que acreditam na cultura feita por quem
                vive e constrói Taguatinga todos os dias."
              </p>
            </blockquote>

            <p>
              A segunda edição reforça o compromisso da entidade com a cultura independente do
              Distrito Federal. O evento é mais do que música — é resistência, identidade territorial
              e valorização de quem faz acontecer no cotidiano de Taguatinga.
            </p>

            <div className="g1-article__infobox">
              <p className="g1-article__infobox-title">📅 Informações do evento</p>
              <ul>
                <li><strong>Data:</strong> 27 de junho de 2026</li>
                <li><strong>Local:</strong> Taguatinga – Brasília/DF</li>
                <li><strong>Edição:</strong> 2ª edição do Tagua Rock</li>
                <li><strong>Atrações:</strong> A serem divulgadas em breve</li>
              </ul>
            </div>

            <p>
              🔥 Atrações, programação e mais novidades serão divulgadas em breve pelos
              canais oficiais da A Bolha Cultura e Meio Ambiente.
            </p>

            <p>
              <strong>TAGUA ROCK 2026 — A nossa seleção entra em campo. 🤘</strong>
            </p>
          </div>

          {/* Tags */}
          <div className="g1-article__tags">
            {['#TaguaRock2026', '#RockAutoral', '#Taguatinga', '#RockDF', '#CulturaDF'].map(tag => (
              <span key={tag} className="g1-article__tag">{tag}</span>
            ))}
          </div>

          {/* Share */}
          <div className="g1-article__share">
            <span className="g1-article__share-label"><Share2 size={14} /> Compartilhar</span>
            <button className="g1-share-btn g1-share-btn--fb">f Facebook</button>
            <button className="g1-share-btn g1-share-btn--tw">𝕏 Twitter</button>
            <button className="g1-share-btn g1-share-btn--copy" onClick={() => navigator.clipboard?.writeText(window.location.href)}>
              🔗 Copiar link
            </button>
          </div>

        </article>

        {/* Sidebar */}
        <aside className="g1-article__sidebar">
          <div className="g1-sidebar-card">
            <p className="g1-sidebar-card__title">Mais eventos</p>
            <Link to="/agenda" className="g1-sidebar-item">
              <span className="g1-sidebar-item__cat verde">Oficina</span>
              <span className="g1-sidebar-item__text">Aquarela do Cerrado — 14 Jun</span>
            </Link>
            <Link to="/agenda" className="g1-sidebar-item">
              <span className="g1-sidebar-item__cat terra">Exposição</span>
              <span className="g1-sidebar-item__text">Raízes e Galhos — 21 Jun</span>
            </Link>
            <Link to="/agenda" className="g1-sidebar-item">
              <span className="g1-sidebar-item__cat verde">Campanha</span>
              <span className="g1-sidebar-item__text">Mutirão de Plantio — 5 Jul</span>
            </Link>
            <Link to="/agenda" className="g1-sidebar-card__link">Ver agenda completa →</Link>
          </div>

          <div className="g1-sidebar-card">
            <p className="g1-sidebar-card__title">Sobre a A Bolha</p>
            <p className="g1-sidebar-card__text">
              Entidade de cultura, arte e meio ambiente sediada em Taguatinga Norte, Brasília/DF.
              Defensora do Cerrado e da cultura independente do DF.
            </p>
            <Link to="/manifesto" className="g1-sidebar-card__link">Leia o manifesto →</Link>
          </div>
        </aside>
      </div>
    </main>
  )
}
