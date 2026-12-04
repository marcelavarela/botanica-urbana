import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

const mensajeError = (code) => {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email o contraseña incorrectos.'
    case 'auth/too-many-requests':
      return 'Demasiados intentos. Probá de nuevo en unos minutos.'
    default:
      return 'No se pudo iniciar sesión. Intentá nuevamente.'
  }
}

export default function Login() {
  const { ingresar } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = location.state?.desde?.pathname || '/panel'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      await ingresar(email, password)
      navigate(destino, { replace: true })
    } catch (err) {
      setError(mensajeError(err.code))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="auth">
      <h1>Ingresar</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Contraseña
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <Link to="/recuperar" className="auth__olvido">¿Olvidaste tu contraseña?</Link>
        {error && <p role="alert" className="auth__error">{error}</p>}
        <button type="submit" disabled={enviando}>
          {enviando ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
      <p>¿No tenés cuenta? <Link to="/registro">Registrate</Link></p>
    </section>
  )
}