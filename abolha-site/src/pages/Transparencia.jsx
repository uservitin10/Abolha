import { FileText, BarChart2, DollarSign, FolderOpen, Handshake } from 'lucide-react'
import './Transparencia.css'

const docs = [
  { icon: <FileText size={22} />, title: 'Documentos Institucionais', items: ['Estatuto Social', 'Atas de reunião', 'CNPJ e registros'] },
  { icon: <BarChart2 size={22} />, title: 'Relatórios Anuais', items: ['Relatório de Atividades 2023', 'Relatório de Atividades 2022', 'Relatório de Atividades 2021'] },
  { icon: <DollarSign size={22} />, title: 'Prestação de Contas', items: ['Receitas e despesas 2023', 'Balanço patrimonial', 'Auditoria independente'] },
  { icon: <FolderOpen size={22} />, title: 'Projetos Apoiados', items: ['Projeto Cerrado Vivo', 'Oficinas de Arte Ambiental', 'Campanha Plantio Nativo'] },
  { icon: <Handshake size={22} />, title: 'Parcerias e Convênios', items: ['Convênio Casa de Cultura', 'Parceria UnB', 'Rede Cidades Sustentáveis'] },
]

export default function Transparencia() {
  return (
    <main className="transparencia">
      <div className="page-hero page-hero--verde">
        <div className="page-hero__inner">
          <span className="section-eyebrow">Gestão aberta</span>
          <h1>Transparência</h1>
        </div>
        <div className="page-hero__wave" aria-hidden="true">
          <svg viewBox="0 0 500 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,30 Q125,70 250,30 Q375,-10 500,30 L500,80 L0,80 Z" fill="var(--creme)" />
          </svg>
        </div>
      </div>

      <section className="transparencia__content">
        <div className="transparencia__inner">
          <p className="transparencia__intro">
            Acreditamos que a transparência é parte de nossa responsabilidade social.
            Disponibilizamos aqui nossos documentos institucionais, relatórios e prestação de contas.
          </p>

          <div className="transparencia__grid">
            {docs.map((d, i) => (
              <div className="trans-card" key={i}>
                <div className="trans-card__icon">{d.icon}</div>
                <h3>{d.title}</h3>
                <ul>
                  {d.items.map((item, j) => (
                    <li key={j}>
                      <span className="trans-card__dot">·</span>
                      <button className="trans-card__link">{item}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="transparencia__note">
            <p>
              Documentos disponíveis mediante solicitação formal.
              Entre em contato pelo e-mail <a href="mailto:abolhacultura@gmail.com">abolhacultura@gmail.com</a> ou
              pelo formulário na página de contato.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
