import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Editor() {
  const navigate = useNavigate()
  const [text, setText] = useState('Escribe o pega aquí tu texto académico. La plataforma aplicará automáticamente el formato APA 7ª edición: fuente Times New Roman 12pt, interlineado doble, márgenes de 2.54 cm y sangría de primera línea de 1.27 cm.')
  const [title, setTitle] = useState('Mi documento académico')
  const [author, setAuthor] = useState('Estudiante UNAD')
  const [formatted, setFormatted] = useState(false)

  const handleFormat = () => {
    setFormatted(true)
  }

  const handleClear = () => {
    setText('')
    setFormatted(false)
  }

  return (
    <div className="editor-container page-padding">
      <h2>✍️ Editor de documentos APA</h2>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '1.25rem 1.5rem',
        boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
        marginBottom: '1.5rem',
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        <div className="form-group" style={{margin: 0, flex: 1, minWidth: '200px'}}>
          <label>Título del documento</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-group" style={{margin: 0, flex: 1, minWidth: '200px'}}>
          <label>Autor</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
      </div>

      <div className="editor-layout">
        <div className="editor-panel">
          <h3>Texto original</h3>
          <div className="editor-toolbar">
            <button className="toolbar-btn">Negrita</button>
            <button className="toolbar-btn">Cursiva</button>
            <button className="toolbar-btn">Título 1</button>
            <button className="toolbar-btn">Título 2</button>
            <button className="toolbar-btn">Cita directa</button>
            <button className="toolbar-btn">Referencia</button>
          </div>
          <textarea
            className="editor-textarea"
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setFormatted(false)
            }}
          />
          <div className="editor-actions">
            <button className="btn-secondary" onClick={handleFormat}>
              ⚡ Aplicar formato APA
            </button>
            <button className="btn-outline" onClick={handleClear}>
              Limpiar
            </button>
          </div>
        </div>

        <div className="preview-panel">
          <h3>
            Vista previa APA
            {formatted && <span className="apa-badge">✓ Formato aplicado</span>}
          </h3>
          <div className="apa-preview">
            {formatted ? (
              <>
                <div style={{
                  textAlign: 'center',
                  marginBottom: '1rem',
                  fontFamily: 'Times New Roman, serif'
                }}>
                  <strong>{title}</strong>
                  <br />
                  <span>{author}</span>
                  <br />
                  <span>Universidad Nacional Abierta y a Distancia — UNAD</span>
                  <br />
                  <span>CCAV Cúcuta, {new Date().getFullYear()}</span>
                </div>
                <hr style={{marginBottom: '1rem', borderColor: '#e2e8f0'}} />
                {text.split('\n').map((paragraph, i) => (
                  paragraph.trim() && (
                    <p key={i} style={{
                      fontFamily: 'Times New Roman, serif',
                      fontSize: '12pt',
                      lineHeight: '2',
                      textIndent: '1.27cm',
                      marginBottom: '0'
                    }}>
                      {paragraph}
                    </p>
                  )
                ))}
              </>
            ) : (
              <div style={{
                color: '#a0aec0',
                textAlign: 'center',
                paddingTop: '4rem',
                fontFamily: 'sans-serif'
              }}>
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📄</div>
                <p>Presiona <strong>"Aplicar formato APA"</strong> para ver la vista previa con el formato correcto</p>
              </div>
            )}
          </div>
          {formatted && (
            <div className="editor-actions">
              <button className="btn-secondary" onClick={() => navigate('/export')}>
                💾 Exportar documento
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Editor