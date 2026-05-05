import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Editor from './pages/Editor'
import Export from './pages/Export'
import Guide from './pages/Guide'

function Navbar() {
  const navigate = useNavigate()
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        📄 APA Platform
      </div>
      <div className="navbar-links">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/dashboard">Mis documentos</NavLink>
        <NavLink to="/editor">Editor</NavLink>
        <NavLink to="/guide">Guía APA</NavLink>
        <NavLink to="/login">Ingresar</NavLink>
      </div>
    </nav>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/export" element={<Export />} />
        <Route path="/guide" element={<Guide />} />
      </Routes>
    </>
  )
}

export default App