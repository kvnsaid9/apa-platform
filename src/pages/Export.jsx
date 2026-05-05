import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Export() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)
  const [exported, setExported] = useState(false)

  const handleExport = () => {
    if (selected) {
      setExported(true)
    }
  }

  return (
    <div className="export-container page-padding">
      <h2>💾 Exportar documento</h2>
      <p>Selecciona el formato en que deseas descargar tu documento con formato APA 7ª edición aplicado.</p>

      <div className="export-options">
        <div
          className={`export-card ${selected === 'pdf' ? 'selected' : ''}`}
          onClick={() => { setSelected('pdf'); setExported(false) }}
        >
          <div className="export-icon">📕</div>
          <h3>PDF</h3>
          <p>Formato ideal para entregar trabajos académicos. Compatible con todos los dispositivos.</p>
        </div>

        <div
          className={`export-card ${selected === 'odt' ? 'selected' : ''}`}
          onClick={() => { setSelected('odt'); setExported(false) }}
        >
          <div className="export-icon">📗</div>
          <h3>ODT</h3>
          <p>Formato editable compatible con LibreOffice y OpenOffice. Ideal para seguir editando.</p>
        </div>
      </div>

      <div className="export-preview-box">
        <h4>📄 Vista previa del documento</h4>
        <div className="doc-preview">
          <div style={{textAlign: 'center', marginBottom: '1rem'}}>
            <strong>Mi documento académico</strong><br />
            Estudiante UNAD<br />
            Universidad Nacional Abierta y a Distancia — UNAD<br />
            CCAV Cúcuta, {new Date().getFullYear()}
          </div>
          <hr style={{marginBottom: '1rem', borderColor: '#e2e8f0'}} />
          <p style={{textIndent: '1.27cm', lineHeight: '2'}}>
            Escribe o pega aquí tu texto académico. La plataforma aplicará automáticamente
            el formato APA 7ª edición: fuente Times New Roman 12pt, interlineado doble,
            márgenes de 2.54 cm y sangría de primera línea de 1.27 cm.
          </p>
        </div>
      </div>

      {!exported ? (
        <button
          className="btn-secondary"
          onClick={handleExport}
          style={{width: '100%', padding: '1rem'}}
        >
          {selected ? `⬇️ Exportar como ${selected.toUpperCase()}` : 'Selecciona un formato primero'}
        </button>
      ) : (
        <div style={{
          background: '#c6f6d5',
          borderRadius: '12px',
          padding: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>✅</div>
          <h3 style={{color: '#276749', marginBottom: '0.5rem'}}>
            ¡Documento exportado exitosamente!
          </h3>
          <p style={{color: '#2f855a', marginBottom: '1rem'}}>
            Tu documento ha sido exportado en formato {selected.toUpperCase()} con todas las normas APA 7ª edición aplicadas.
          </p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
            <button className="btn-secondary" onClick={() => navigate('/editor')}>
              ✍️ Editar otro documento
            </button>
            <button className="btn-outline" onClick={() => navigate('/dashboard')}>
              📁 Ir a mis documentos
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Export