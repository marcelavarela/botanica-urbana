import { useEffect, useState } from 'react'
import { useAuth } from '../Context/AuthContext'
import {
  listarProductos, crearProducto, actualizarProducto, eliminarProducto,
} from '../firebase/productosService'
import FormularioProducto from '../Components/panel/FormularioProducto'

export default function Panel() {
  const { usuario } = useAuth()
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [mostrarForm, setMostrarForm] = useState(false)
  const [editando, setEditando] = useState(null) // null = producto nuevo

  const cargar = async () => {
    setCargando(true)
    setError('')
    try {
      setProductos(await listarProductos())
    } catch (err) {
      console.error(err)
      setError('No se pudieron cargar los productos. Intentá de nuevo.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargar()
  }, [])

  const abrirNuevo = () => {
    setEditando(null)
    setMostrarForm(true)
  }

  const abrirEditar = (producto) => {
    setEditando(producto)
    setMostrarForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } 
  
  const cerrarForm = () => {
    setMostrarForm(false)
    setEditando(null)
  }

  const handleGuardar = async (datos) => {
    setGuardando(true)
    setError('')
    try {
      if (editando) {
        await actualizarProducto(editando.id, datos)
      } else {
        await crearProducto(datos)
      }
      cerrarForm()
      await cargar()
    } catch (err) {
      console.error(err)
      setError('No se pudo guardar el producto. Revisá los permisos o intentá de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  const handleEliminar = async (producto) => {
    const ok = window.confirm(
      `¿Eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`
    )
    if (!ok) return
    setError('')
    try {
      await eliminarProducto(producto.id)
      setProductos((prev) => prev.filter((p) => p.id !== producto.id))
    } catch (err) {
      console.error(err)
      setError('No se pudo eliminar el producto.')
    }
  }

  return (
    <section className="panel">
      <h1>Panel de gestión</h1>
      <p>Sesión iniciada como {usuario?.displayName || usuario?.email}</p>

      {error && <p role="alert" className="auth__error">{error}</p>}

      {mostrarForm ? (
        <FormularioProducto
          producto={editando}
          onGuardar={handleGuardar}
          onCancelar={cerrarForm}
          guardando={guardando}
        />
      ) : (
        <button type="button" className="panel__nuevo" onClick={abrirNuevo}>
          + Nuevo producto
        </button>
      )}

      {cargando ? (
        <p>Cargando productos...</p>
      ) : productos.length === 0 ? (
        <p>Todavía no hay productos.</p>
      ) : (
        <ul className="panel__lista">
          {productos.map((p) => (
            <li key={p.id} className="panel__card">
              {p.imagen ? (
                <img className="panel__card-img" src={p.imagen} alt={p.nombre} />
              ) : (
                <div className="panel__card-img" />
              )}

              <div className="panel__card-info">
                <h3>{p.nombre}</h3>
                <span className="panel__etiqueta">{p.categoria}</span>
                <p className="panel__card-datos">
                  <strong>${p.precio}</strong> · Stock: {p.stock}
                </p>
              </div>

              <div className="panel__acciones">
                <button type="button" className="btn btn--editar" onClick={() => abrirEditar(p)}>
                  Editar
                </button>
                <button type="button" className="btn btn--eliminar" onClick={() => handleEliminar(p)}>
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}