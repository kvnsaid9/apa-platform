import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleRegister = () => {
    if (name && email && password) {
      navigate('/dashboard')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>📄 Crear cuenta</h2>
        <p>Regístrate gratis y comienza a formatear tus documentos</p>

        <div className="form-group">
          <label>Nombre completo</label>
          <input
            type="text"
            placeholder="Tu nombre completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Correo electrónico</label>
          <input
            type="email"
            placeholder="tucorreo@unad.edu.co"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn-full" onClick={handleRegister}>
          Crear cuenta
        </button>

        <div className="login-footer">
          ¿Ya tienes cuenta?{' '}
          <a onClick={() => navigate('/login')} style={{cursor:'pointer'}}>
            Inicia sesión
          </a>
        </div>
      </div>
    </div>
  )
}

export default Register