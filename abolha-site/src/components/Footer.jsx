import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__symbol">◉</span>
          <p className="footer__name">A Bolha</p>
          <p className="footer__sub">Cultura & Meio Ambiente</p>
          <p className="footer__tagline">
            Unindo arte, cultura e ecologia pelo Cerrado e pelo Brasil.
          </p>
        </div>

        <div className="footer__links">
          <p className="footer__col-title">Navegação</p>
          <Link to="/">Início</Link>
          <Link to="/manifesto">Manifesto</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/parcerias">Parcerias</Link>
          <Link to="/transparencia">Transparência</Link>
          <Link to="/contato">Contato</Link>
        </div>

        <div className="footer__contact">
          <p className="footer__col-title">Contato</p>
          <a href="mailto:abolhacultura@gmail.com">
            <Mail size={14} /> abolhacultura@gmail.com
          </a>
          <a href="tel:+5561998174337">
            <Phone size={14} /> 61 99817-4337
          </a>
          <span>
            <MapPin size={14} /> Q QND 54, Casa 31<br />
            Taguatinga Norte – Brasília/DF
          </span>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} A Bolha Cultura e Meio Ambiente. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
