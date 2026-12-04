import {
  collection, getDocs, addDoc, doc, updateDoc, deleteDoc,
} from 'firebase/firestore'
import { db } from './config'

const productosRef = collection(db, 'Productos')

export async function listarProductos() {
  const snap = await getDocs(productosRef)
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (a.nombre || '').localeCompare(b.nombre || ''))
}

export const crearProducto = (datos) => addDoc(productosRef, datos)

export const actualizarProducto = (id, datos) =>
  updateDoc(doc(db, 'Productos', id), datos)

export const eliminarProducto = (id) => deleteDoc(doc(db, 'Productos', id))