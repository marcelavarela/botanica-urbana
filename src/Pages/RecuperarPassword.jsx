import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

const mensajeError = (code) => {
  switch (code) {
    case 'auth/invalid-email':
      return 'El email no es válido.'
    case 'auth/too-many-requests':
      return 'Demasiados intentos. Probá de nuevo en unos minutos.'
    default:
      return 'No se pudo enviar el correo. Intentá nuevamente.'
  }
}

export default function RecuperarPassword() {
  const { restablecerPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMensaje('')
    setEnviando(true)
    try {
      await restablecerPassword(email)
      setMensaje(
        'Si el email está registrado, te enviamos un enlace para crear una nueva contraseña. Revisá también la carpeta de spam.'
      )
    } catch (err) {
      setError(mensajeError(err.code))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="auth">
      <h1>Recuperar contraseña</h1>
      <p>Ingresá tu email y te enviamos un enlace para crear una nueva.</p>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        {error && <p role="alert" className="auth__error">{error}</p>}
        {mensaje && <p role="status">{mensaje}</p>}
        <button type="submit" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Enviar enlace'}
        </button>
      </form>
      <p><Link to="/login">Volver a ingresar</Link></p>
    </section>
  )
}