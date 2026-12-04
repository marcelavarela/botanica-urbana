import { useState, useEffect } from 'react'

const categorias = [
  { slug: 'interior', etiqueta: 'Interior' },
  { slug: 'exterior', etiqueta: 'Exterior' },
  { slug: 'exoticas', etiqueta: 'Exóticas' },
  { slug: 'suculentas-cactus', etiqueta: 'Suculentas y cactus' },
  { slug: 'con-flor', etiqueta: 'Con flor' },
]

const vacio = {
  nombre: '', precio: '', stock: '', categoria: 'interior', imagen: '', descripcion: '',
}

export default function FormularioProducto({ producto, onGuardar, onCancelar, guardando }) {
  const [form, setForm] = useState(vacio)
  const [errores, setErrores] = useState({})

  // Si se elige un producto para editar, se cargan sus datos; si no, queda vacío
  useEffect(() => {
    setForm(
      producto
        ? {
            nombre: producto.nombre ?? '',
            precio: String(producto.precio ?? ''),
            stock: String(producto.stock ?? ''),
            categoria: producto.categoria ?? 'interior',
            imagen: producto.imagen ?? '',
            descripcion: producto.descripcion ?? '',
          }
        : vacio
    )
    setErrores({})
  }, [producto])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validar = () => {
    const e = {}
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio.'
    if (form.precio === '' || Number(form.precio) <= 0)
      e.precio = 'El precio debe ser mayor a 0.'
    if (form.stock === '' || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0)
      e.stock = 'El stock debe ser un número entero de 0 o más.'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validar()
    setErrores(e)
    if (Object.keys(e).length > 0) return

    onGuardar({
      nombre: form.nombre.trim(),
      precio: Number(form.precio),
      stock: Number(form.stock),
      categoria: form.categoria,
      imagen: form.imagen.trim(),
      descripcion: form.descripcion.trim(),
    })
  }

  return (
    <form className="panel__form" onSubmit={handleSubmit} noValidate>
      <h2>{producto ? 'Editar producto' : 'Nuevo producto'}</h2>

      <label>
        Nombre
        <input name="nombre" value={form.nombre} onChange={handleChange} />
        {errores.nombre && <span className="auth__error">{errores.nombre}</span>}
      </label>

      <label>
        Precio
        <input name="precio" type="number" min="0" step="1" value={form.precio} onChange={handleChange} />
        {errores.precio && <span className="auth__error">{errores.precio}</span>}
      </label>

      <label>
        Stock
        <input name="stock" type="number" min="0" step="1" value={form.stock} onChange={handleChange} />
        {errores.stock && <span className="auth__error">{errores.stock}</span>}
      </label>

      <label>
        Categoría
        <select name="categoria" value={form.categoria} onChange={handleChange}>
          {categorias.map((c) => (
            <option key={c.slug} value={c.slug}>{c.etiqueta}</option>
          ))}
        </select>
      </label>

      <label>
        URL de la imagen
        <input name="imagen" value={form.imagen} onChange={handleChange} />
      </label>

      <label>
        Descripción
        <textarea name="descripcion" rows="3" value={form.descripcion} onChange={handleChange} />
      </label>

      <div className="panel__form-botones">
        <button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar'}
        </button>
        <button type="button" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </button>
      </div>
    </form>
  )
}