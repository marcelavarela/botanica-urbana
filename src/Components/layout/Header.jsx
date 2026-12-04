import { Link } from 'react-router-dom'
import { ShoppingBag, User, Leaf, LogOut, LayoutDashboard } from 'lucide-react'
import { useCarrito } from '../../Context/CarritoContext'
import { useAuth } from '../../Context/AuthContext'

export default function Header() {
  const { cantidadTotal } = useCarrito()
  const { usuario, esAdmin, salir } = useAuth()

  return (
    <header className="header">
      <Link to="/" className="header__marca">
        <Leaf aria-hidden="true" />
        <span className="header__nombre">Botánica Urbana</span>
      </Link>

      <div className="header__acciones">
        {usuario ? (
          <>
            {esAdmin && (
              <Link to="/panel" aria-label="Panel de gestión"><LayoutDashboard /></Link>
            )}
            <button type="button" onClick={salir} aria-label="Cerrar sesión"><LogOut /></button>
          </>
        ) : (
          <Link to="/login" aria-label="Ingresar"><User /></Link>
        )}
        <Link to="/carrito" className="header__carrito" aria-label="Ver carrito">
          <ShoppingBag />
          {cantidadTotal > 0 && <span className="header__badge">{cantidadTotal}</span>}
        </Link>
      </div>
    </header>
  )
}