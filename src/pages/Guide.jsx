function Guide() {
  return (
    <div className="guide-container page-padding">
      <h2>📚 Guía de normas APA 7ª edición</h2>
      <p>Consulta los aspectos más importantes del formato APA para tus documentos académicos.</p>

      <div className="guide-sections">

        <div className="guide-card">
          <h3>📐 Formato general del documento</h3>
          <ul>
            <li>Fuente: Times New Roman, tamaño 12pt en todo el documento</li>
            <li>Interlineado doble en todo el texto, incluyendo referencias</li>
            <li>Márgenes de 2.54 cm en todos los lados (arriba, abajo, izquierda, derecha)</li>
            <li>Sangría de primera línea de 1.27 cm en cada párrafo</li>
            <li>Alineación del texto justificada</li>
            <li>Numeración de páginas en la esquina superior derecha</li>
          </ul>
        </div>

        <div className="guide-card">
          <h3>📝 Citas en el texto</h3>
          <ul>
            <li>Cita corta (menos de 40 palabras): se incluye en el párrafo entre comillas</li>
            <li>Cita larga (más de 40 palabras): bloque aparte con sangría de 1.27 cm sin comillas</li>
            <li>Formato autor-fecha: (Apellido, año) o (Apellido, año, p. XX)</li>
            <li>Dos autores: (Apellido1 y Apellido2, año)</li>
            <li>Tres o más autores: (Primer apellido et al., año)</li>
            <li>Sin autor: usar título abreviado entre comillas y año</li>
          </ul>
          <div className="example-box">
            <p><strong>Ejemplo cita corta:</strong><br />
            Según García (2020), "la educación virtual ha transformado los modelos pedagógicos tradicionales" (p. 45).</p>
          </div>
        </div>

        <div className="guide-card">
          <h3>📖 Referencias bibliográficas</h3>
          <ul>
            <li>La lista de referencias va al final del documento en página aparte</li>
            <li>Título "Referencias" centrado y en negrita, sin subrayar</li>
            <li>Orden alfabético por apellido del primer autor</li>
            <li>Sangría francesa (hanging indent) de 1.27 cm desde la segunda línea</li>
            <li>Incluir DOI o URL cuando esté disponible</li>
          </ul>
          <div className="example-box">
            <p><strong>Libro:</strong><br />
            Apellido, N. (Año). <em>Título del libro</em>. Editorial.<br /><br />
            <strong>Artículo de revista:</strong><br />
            Apellido, N. (Año). Título del artículo. <em>Nombre de la Revista, volumen</em>(número), páginas. https://doi.org/xxxxx</p>
          </div>
        </div>

        <div className="guide-card">
          <h3>🏷️ Títulos y encabezados</h3>
          <ul>
            <li>Nivel 1: centrado, negrita, mayúscula inicial — para secciones principales</li>
            <li>Nivel 2: alineado a la izquierda, negrita, mayúscula inicial</li>
            <li>Nivel 3: alineado a la izquierda, negrita, cursiva, mayúscula inicial</li>
            <li>Nivel 4: con sangría, negrita, mayúscula inicial, termina en punto</li>
            <li>Nivel 5: con sangría, negrita, cursiva, mayúscula inicial, termina en punto</li>
          </ul>
        </div>

        <div className="guide-card">
          <h3>📊 Tablas y figuras</h3>
          <ul>
            <li>Tablas: numeradas en orden (Tabla 1, Tabla 2...), título en cursiva sobre la tabla</li>
            <li>Figuras: numeradas en orden (Figura 1, Figura 2...), título en cursiva bajo la figura</li>
            <li>Nota al pie con fuente de donde proviene la información</li>
            <li>No usar colores innecesarios, preferir escala de grises</li>
          </ul>
          <div className="example-box">
            <p><strong>Tabla 1</strong><br />
            <em>Comparación de plataformas de formato académico</em><br /><br />
            <em>Nota.</em> Elaboración propia basada en García (2020).</p>
          </div>
        </div>

        <div className="guide-card">
          <h3>📄 Portada del documento</h3>
          <ul>
            <li>Título del trabajo: centrado, negrita, en la mitad superior de la página</li>
            <li>Nombre completo del autor o autores debajo del título</li>
            <li>Nombre de la institución, facultad o programa</li>
            <li>Nombre del curso y código</li>
            <li>Nombre del docente</li>
            <li>Ciudad y año de entrega</li>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default Guide