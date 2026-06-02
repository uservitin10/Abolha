import { Calendar, MapPin, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Agenda.css'

const events = [
  {
    type: 'Oficina',
    title: 'Aquarela do Cerrado',
    date: '14 Jun 2026',
    time: '14h–17h',
    local: 'Casa de Cultura de Taguatinga',
    desc: 'Oficina de pintura inspirada na flora e paisagens do Cerrado. Para todos os níveis.',
    color: 'verde',
  },
  {
    type: 'Exposição',
    title: 'Raízes e Galhos',
    date: '21–28 Jun 2026',
    time: 'Terça a domingo, 10h–18h',
    local: 'Centro Cultural Banco do Brasil, Brasília',
    desc: 'Exposição coletiva de arte visual sobre identidade e pertencimento ao território do Cerrado.',
    color: 'terra',
  },
  {
    type: 'Campanha Ambiental',
    title: 'Mutirão de Plantio de Ipê',
    date: '5 Jul 2026',
    time: '7h–11h',
    local: 'Parque Ecológico de Taguatinga',
    desc: 'Ação coletiva de reflorestamento com espécies nativas do Cerrado. Traga água e protetor solar.',
    color: 'verde',
  },
  {
    type: 'Encontro',
    title: 'Roda de Conversa: Saberes Tradicionais',
    date: '19 Jul 2026',
    time: '16h–18h30',
    local: 'Sede da A Bolha – Taguatinga Norte',
    desc: 'Encontro aberto com mestres e guardiões do saber popular do Centro-Oeste.',
    color: 'terra',
  },
]

export default function Agenda() {
  return (
    <main className="agenda">
      <div className="page-hero page-hero--verde">
        <div className="page-hero__inner">
          <span className="section-eyebrow">Próximos eventos</span>
          <h1>Agenda</h1>
        </div>
        <div className="page-hero__wave" aria-hidden="true">
          <svg viewBox="0 0 500 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,30 Q125,70 250,30 Q375,-10 500,30 L500,80 L0,80 Z" fill="var(--creme)" />
          </svg>
        </div>
      </div>

      <section className="agenda__content">
        <div className="agenda__inner">

          {/* ===== TAGUA ROCK DESTAQUE ===== */}
          <div className="tagua-rock-card">
            <div className="tagua-rock-card__bg-stripes" aria-hidden="true" />

            <div className="tagua-rock-card__left">
              <div className="tagua-rock-card__badge">🎸 Festival de Rock</div>
              <div className="tagua-rock-card__logo">
                TAGUA<span>ROCK</span>
              </div>
              <div className="tagua-rock-card__edition">2ª Edição · 2026</div>

              <div className="tagua-rock-card__save">
                <span className="tagua-rock-card__save-label">SAVE THE DATE</span>
                <span className="tagua-rock-card__save-date">27.06</span>
              </div>

              <p className="tagua-rock-card__desc">
                Taguatinga volta a ser palco de uma grande celebração da música autoral,
                da cultura independente e da força das bandas da nossa cidade.
              </p>

              <div className="tagua-rock-card__meta">
                <span><Calendar size={14} /> 27 de junho de 2026</span>
                <span><MapPin size={14} /> Taguatinga – Brasília/DF</span>
              </div>

              <Link to="/noticias/tagua-rock-2026" className="tagua-rock-card__btn">
                Leia a matéria completa 🤘
              </Link>
            </div>

            <div className="tagua-rock-card__right" aria-hidden="true">
              <div className="tagua-rock-card__neymar-wrap">
                <div className="tagua-rock-card__neymar-speech">
                  Ei Ney, a gente te ama,<br />mas hoje tem rock! 🎸
                </div>
                {/* Neymar SVG illustration */}
                <svg className="tagua-rock-card__neymar-svg" viewBox="0 0 180 220" xmlns="http://www.w3.org/2000/svg">
                  {/* Body falling / diving pose */}
                  <ellipse cx="90" cy="200" rx="55" ry="8" fill="rgba(0,0,0,0.15)" />
                  {/* Shirt - yellow Brazil */}
                  <ellipse cx="90" cy="130" rx="32" ry="38" fill="#FFDF00" />
                  {/* Shorts - blue */}
                  <rect x="72" y="155" width="36" height="28" rx="4" fill="#009C3B" />
                  {/* Left leg */}
                  <rect x="74" y="178" width="14" height="26" rx="5" fill="#f4c89a" transform="rotate(-15 74 178)" />
                  {/* Right leg up in the air */}
                  <rect x="96" y="145" width="14" height="30" rx="5" fill="#f4c89a" transform="rotate(-60 96 145)" />
                  {/* Socks white */}
                  <rect x="68" y="193" width="14" height="12" rx="3" fill="white" transform="rotate(-15 68 193)" />
                  {/* Boot left */}
                  <ellipse cx="68" cy="207" rx="10" ry="6" fill="#111" transform="rotate(-15 68 207)" />
                  {/* Arms flailing */}
                  <line x1="80" y1="130" x2="48" y2="108" stroke="#f4c89a" strokeWidth="10" strokeLinecap="round" />
                  <line x1="100" y1="130" x2="130" y2="105" stroke="#f4c89a" strokeWidth="10" strokeLinecap="round" />
                  {/* Head */}
                  <circle cx="90" cy="95" r="22" fill="#f4c89a" />
                  {/* Hair */}
                  <ellipse cx="90" cy="76" rx="20" ry="10" fill="#2a1a0a" />
                  <ellipse cx="75" cy="80" rx="8" ry="12" fill="#2a1a0a" />
                  <ellipse cx="105" cy="80" rx="8" ry="12" fill="#2a1a0a" />
                  {/* Eyes X X (knocked out) */}
                  <text x="78" y="96" fontSize="11" fill="#333" fontWeight="bold">✕</text>
                  <text x="93" y="96" fontSize="11" fill="#333" fontWeight="bold">✕</text>
                  {/* Mouth - ouch */}
                  <path d="M82 104 Q90 100 98 104" stroke="#c0392b" strokeWidth="2" fill="none" strokeLinecap="round" />
                  {/* Stars around head */}
                  <text x="55" y="75" fontSize="14">⭐</text>
                  <text x="115" y="72" fontSize="14">⭐</text>
                  <text x="85" y="60" fontSize="12">✨</text>
                  {/* Brazil number 10 on shirt */}
                  <text x="82" y="140" fontSize="16" fill="#009C3B" fontWeight="bold" fontFamily="serif">10</text>
                </svg>
                <div className="tagua-rock-card__neymar-caption">
                  A torcida pode até mudar de camisa,<br />mas quem vive o rock sabe onde é o seu lugar 🎵
                </div>
              </div>
            </div>
          </div>
          {/* ===== FIM TAGUA ROCK ===== */}

          <h2 className="agenda__section-title">Outros eventos</h2>

          <div className="agenda__events">
            {events.map((ev, i) => (
              <div className={`event-card event-card--${ev.color}`} key={i}>
                <div className="event-card__type">{ev.type}</div>
                <h3 className="event-card__title">{ev.title}</h3>
                <p className="event-card__desc">{ev.desc}</p>
                <div className="event-card__meta">
                  <span><Calendar size={13} /> {ev.date}</span>
                  <span><Clock size={13} /> {ev.time}</span>
                  <span><MapPin size={13} /> {ev.local}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="agenda__note">
            <p>
              Novos eventos são adicionados periodicamente.
              Entre em <Link to="/contato">contato</Link> para informações ou para propor uma atividade.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
