import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
  return (
    <>
      <div className="home-hero">
        <h1>Aplica normas APA 7ª edición de forma automática</h1>
        <p>Plataforma web para estudiantes de la UNAD. Formatea tus documentos académicos fácilmente y expórtalos en PDF u ODT.</p>
        <button className="btn-primary" onClick={() => navigate('/register')}>
          Comenzar gratis
        </button>
      </div>

      <section className="features-section">
        <h2>¿Qué puedes hacer con APA Platform?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✍️</div>
            <h3>Editor inteligente</h3>
            <p>Escribe o pega tu texto y aplica formato APA automáticamente con un clic.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📐</div>
            <h3>Formato automático</h3>
            <p>Márgenes, interlineado doble, fuente Times New Roman 12pt y sangría aplicados al instante.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Guía APA integrada</h3>
            <p>Consulta las normas APA 7ª edición directamente en la plataforma mientras editas.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💾</div>
            <h3>Exportar en PDF y ODT</h3>
            <p>Descarga tu documento listo para entregar en el formato que necesites.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Gestión de documentos</h3>
            <p>Guarda, organiza y accede a todos tus documentos académicos desde tu cuenta.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Diseñado para la UNAD</h3>
            <p>Pensado especialmente para estudiantes del CCAV Cúcuta y toda la comunidad UNAD.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home