import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    if (email && password) {
      navigate('/dashboard')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>📄 APA Platform</h2>
        <p>Inicia sesión para acceder a tus documentos</p>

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
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn-full" onClick={handleLogin}>
          Iniciar sesión
        </button>

        <div className="login-footer">
          ¿No tienes cuenta?{' '}
          <a onClick={() => navigate('/register')} style={{cursor:'pointer'}}>
            Regístrate aquí
          </a>
        </div>
      </div>
    </div>
  )
}

export default Login