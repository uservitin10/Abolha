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
          <span>Tagua Rock — Line-up em breve</span>
        </div>
      </div>

      <div className="g1-article__layout">
        <article className="g1-article__main">

          {/* Category tag */}
          <div className="g1-article__category">
            <span className="g1-cat-tag">🎸 Música & Cultura</span>
            <span className="g1-cat-tag g1-cat-tag--rock">Rock Autoral · DF</span>
          </div>

          {/* Headline */}
          <h1 className="g1-article__headline">
            O rock já está em concentração: Tagua Rock anuncia que em breve revela as 9 bandas do line-up oficial
          </h1>

          {/* Subheadline */}
          <p className="g1-article__summary">
            Os amplificadores estão ligados, as guitarras já começaram a aquecer — e a torcida do rock sabe: vem peso por aí. 🔥🤘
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
              <span className="g1-article__date"><Calendar size={13} /> 06 jun. 2026</span>
              <span className="g1-article__read-time"><Clock size={13} /> 2 min de leitura</span>
            </div>
          </div>

          <div className="g1-article__divider" />

          {/* Featured image */}
          <div className="g1-article__poster-wrap">
            <img
              src="/tagua-rock-teaser.jpeg"
              className="g1-article__poster"
              alt="Tagua Rock — Logo mais anunciaremos as bandas do line-up"
            />
            <p className="g1-article__poster-caption">
              Teaser oficial do Tagua Rock — "Logo mais anunciaremos as bandas do line-up"
            </p>
          </div>

          {/* Article body */}
          <div className="g1-article__body">
            <p>
              O <strong>Tagua Rock</strong> já está em concentração. Os amplificadores estão ligados,
              as guitarras já começaram a aquecer — e a torcida do rock sabe: vem peso por aí.
            </p>

            <p>
              Em breve, serão anunciadas as <strong>9 bandas</strong> que irão subir ao palco da
              terceira edição do festival. A expectativa está no ar, e quem acompanha a cena
              autoral do Distrito Federal já sabe que o Tagua Rock não decepciona.
            </p>

            <blockquote className="g1-article__blockquote">
              <p>
                "Aqui não tem VAR… Aqui o que vale é roda, distorção e rock'n'roll." 🤘🔥
              </p>
            </blockquote>

            <p>
              O festival, realizado pela <strong>A Bolha Cultura e Meio Ambiente</strong>, se consolidou
              como um dos principais palcos da música autoral de Taguatinga, reunindo bandas locais,
              fãs e toda a energia do rock produzido no DF.
            </p>

            <div className="g1-article__infobox">
              <p className="g1-article__infobox-title">📢 Fique de olho</p>
              <ul>
                <li><strong>Em breve:</strong> As 9 bandas do line-up oficial</li>
                <li><strong>Festival:</strong> Tagua Rock — 3ª Edição</li>
                <li><strong>Realização:</strong> A Bolha Cultura e Meio Ambiente</li>
                <li><strong>Local:</strong> Taguatinga – Brasília/DF</li>
              </ul>
            </div>

            <p>
              Acompanhe os canais oficiais da A Bolha para não perder o anúncio do line-up. 🎸
            </p>
          </div>

          {/* Tags */}
          <div className="g1-article__tags">
            {['#TaguaRock', '#RockDF', '#RockAutoral', '#FestivalDeRock', '#Taguatinga'].map(tag => (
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
              <span className="g1-sidebar-item__cat verde">Festival</span>
              <span className="g1-sidebar-item__text">Tagua Rock — 27 Jun · Taguaparque</span>
            </Link>
            <Link to="/agenda" className="g1-sidebar-item">
              <span className="g1-sidebar-item__cat verde">Oficina</span>
              <span className="g1-sidebar-item__text">Aquarela do Cerrado — 14 Jun</span>
            </Link>
            <Link to="/agenda" className="g1-sidebar-item">
              <span className="g1-sidebar-item__cat terra">Exposição</span>
              <span className="g1-sidebar-item__text">Raízes e Galhos — 21 Jun</span>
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
