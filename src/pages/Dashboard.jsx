import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()

  const documents = [
    { id: 1, name: 'Ensayo sobre inteligencia artificial', date: '28 abril 2026' },
    { id: 2, name: 'Informe de práctica empresarial', date: '25 abril 2026' },
    { id: 3, name: 'Monografía sistemas distribuidos', date: '20 abril 2026' },
    { id: 4, name: 'Reseña crítica metodología CDIO', date: '15 abril 2026' },
  ]

  return (
    <div className="dashboard-container page-padding">
      <div className="dashboard-header">
        <h2>Bienvenido, Estudiante UNAD 👋</h2>
        <p>Gestiona y edita tus documentos académicos con formato APA 7ª edición</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-number">4</div>
          <div className="stat-label">Documentos guardados</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">3</div>
          <div className="stat-label">Exportados en PDF</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">1</div>
          <div className="stat-label">Exportados en ODT</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">7ª</div>
          <div className="stat-label">Edición APA aplicada</div>
        </div>
      </div>

      <div className="documents-section">
        <h3>📁 Mis documentos</h3>
        <div className="documents-list">
          {documents.map((doc) => (
            <div className="document-item" key={doc.id}>
              <div className="doc-info">
                <h4>📄 {doc.name}</h4>
                <span>Última edición: {doc.date}</span>
              </div>
              <div className="doc-actions">
                <button
                  className="btn-sm edit"
                  onClick={() => navigate('/editor')}
                >
                  Editar
                </button>
                <button
                  className="btn-sm edit"
                  onClick={() => navigate('/export')}
                >
                  Exportar
                </button>
                <button className="btn-sm delete">
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{marginTop: '1.5rem'}}>
          <button className="btn-secondary" onClick={() => navigate('/editor')}>
            + Nuevo documento
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard