import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../config/firebase'

const COLECCION = 'proveedores'

function ordenarPorFecha(proveedores) {
  return [...proveedores].sort(
    (a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)
  )
}

export function suscribirProveedores(onDatos, onError) {
  if (!db) return () => {}

  const q = query(collection(db, COLECCION))
  return onSnapshot(
    q,
    (snapshot) => {
      const proveedores = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }))
      onDatos(ordenarPorFecha(proveedores))
    },
    onError
  )
}

export function crearProveedor(datos) {
  return addDoc(collection(db, COLECCION), {
    ...datos,
    createdAt: serverTimestamp(),
  })
}

export function actualizarProveedor(id, datos) {
  return updateDoc(doc(db, COLECCION, id), datos)
}

export function eliminarProveedor(id) {
  return deleteDoc(doc(db, COLECCION, id))
}
