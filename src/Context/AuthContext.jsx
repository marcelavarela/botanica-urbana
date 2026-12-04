import { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth'
import { auth } from '../firebase/config'

const AuthContext = createContext(null)
const ADMIN_EMAIL = 'admin@gmail.com'

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  // Firebase avisa si hay sesión (también al recargar la página)
  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (u) => {
      setUsuario(u)
      setCargando(false)
    })
    return cancelar
  }, [])

  const esAdmin = usuario?.email === ADMIN_EMAIL

  const registrar = async (nombre, email, password) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    if (nombre) await updateProfile(cred.user, { displayName: nombre })
    return cred.user
  }

  const ingresar = (email, password) =>
    signInWithEmailAndPassword(auth, email, password)

  const salir = () => signOut(auth)

  const restablecerPassword = (email) => sendPasswordResetEmail(auth, email)

  return (
    <AuthContext.Provider
      value={{ usuario, cargando, esAdmin, registrar, ingresar, salir, restablecerPassword }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de un AuthProvider')
  return ctx
}