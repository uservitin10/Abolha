import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import './Contato.css'

export default function Contato() {
  const [form, setForm] = useState({ nome: '', email: '', assunto: '', mensagem: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main className="contato">
      <div className="page-hero page-hero--terra">
        <div className="page-hero__inner">
          <span className="section-eyebrow">Fale conosco</span>
          <h1>Contato</h1>
        </div>
        <div className="page-hero__wave" aria-hidden="true">
          <svg viewBox="0 0 500 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,30 Q125,70 250,30 Q375,-10 500,30 L500,80 L0,80 Z" fill="var(--creme)" />
          </svg>
        </div>
      </div>

      <section className="contato__content">
        <div className="contato__inner">
          <div className="contato__info">
            <h2>Vamos nos conectar</h2>
            <p>
              Quer propor uma parceria, participar de uma atividade, solicitar documentos
              ou apenas trocar uma ideia? Estamos aqui.
            </p>

            <div className="contato__details">
              <a href="mailto:abolhacultura@gmail.com" className="contato__item">
                <div className="contato__item-icon"><Mail size={20} /></div>
                <div>
                  <span className="contato__item-label">Email</span>
                  <span className="contato__item-value">abolhacultura@gmail.com</span>
                </div>
              </a>

              <a href="tel:+5561998174337" className="contato__item">
                <div className="contato__item-icon"><Phone size={20} /></div>
                <div>
                  <span className="contato__item-label">Telefone</span>
                  <span className="contato__item-value">61 99817-4337</span>
                </div>
              </a>

              <div className="contato__item">
                <div className="contato__item-icon"><MapPin size={20} /></div>
                <div>
                  <span className="contato__item-label">Endereço</span>
                  <span className="contato__item-value">Q QND 54, Casa 31<br />Taguatinga Norte – Brasília/DF</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contato__form-wrap">
            {sent ? (
              <div className="contato__success">
                <CheckCircle size={48} className="contato__success-icon" />
                <h3>Mensagem enviada!</h3>
                <p>Obrigado pelo contato. Retornaremos em breve.</p>
                <button className="btn btn--outline" onClick={() => { setSent(false); setForm({ nome: '', email: '', assunto: '', mensagem: '' }) }}>
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form className="contato__form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="nome">Nome</label>
                  <input id="nome" name="nome" type="text" value={form.nome} onChange={handleChange} placeholder="Seu nome" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="seu@email.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="assunto">Assunto</label>
                  <input id="assunto" name="assunto" type="text" value={form.assunto} onChange={handleChange} placeholder="Sobre o que você quer falar?" required />
                </div>
                <div className="form-group">
                  <label htmlFor="mensagem">Mensagem</label>
                  <textarea id="mensagem" name="mensagem" rows="5" value={form.mensagem} onChange={handleChange} placeholder="Sua mensagem..." required />
                </div>
                <button type="submit" className="btn btn--primary contato__submit">
                  Enviar mensagem <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
