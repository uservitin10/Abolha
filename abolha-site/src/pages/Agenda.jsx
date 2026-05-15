import { Calendar, MapPin, Clock } from 'lucide-react'
import './Agenda.css'

const events = [
  {
    type: 'Oficina',
    title: 'Aquarela do Cerrado',
    date: '14 Jun 2025',
    time: '14h–17h',
    local: 'Casa de Cultura de Taguatinga',
    desc: 'Oficina de pintura inspirada na flora e paisagens do Cerrado. Para todos os níveis.',
    color: 'verde',
  },
  {
    type: 'Exposição',
    title: 'Raízes e Galhos',
    date: '21–28 Jun 2025',
    time: 'Terça a domingo, 10h–18h',
    local: 'Centro Cultural Banco do Brasil, Brasília',
    desc: 'Exposição coletiva de arte visual sobre identidade e pertencimento ao território do Cerrado.',
    color: 'terra',
  },
  {
    type: 'Campanha Ambiental',
    title: 'Mutirão de Plantio de Ipê',
    date: '5 Jul 2025',
    time: '7h–11h',
    local: 'Parque Ecológico de Taguatinga',
    desc: 'Ação coletiva de reflorestamento com espécies nativas do Cerrado. Traga água e protetor solar.',
    color: 'verde',
  },
  {
    type: 'Encontro',
    title: 'Roda de Conversa: Saberes Tradicionais',
    date: '19 Jul 2025',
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
              Entre em <a href="/contato">contato</a> para informações ou para propor uma atividade.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
