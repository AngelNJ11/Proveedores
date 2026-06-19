import { useEffect, useState } from 'react'
import { db } from '../config/firebase'
import {
  actualizarProveedor,
  crearProveedor,
  eliminarProveedor,
  suscribirProveedores,
} from '../services/proveedoresService'
import { parseFirebaseError } from '../utils/firebaseErrors'

export function useProveedores() {
  const [proveedores, setProveedores] = useState([])
  const [cargando, setCargando] = useState(() => Boolean(db))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!db) return

    return suscribirProveedores(
      (datos) => {
        setProveedores(datos)
        setCargando(false)
      },
      (err) => {
        setError(parseFirebaseError(err))
        setCargando(false)
        console.error(err)
      }
    )
  }, [])

  const guardar = async (datos, id = null) => {
    setError('')
    try {
      if (id) {
        await actualizarProveedor(id, datos)
      } else {
        await crearProveedor(datos)
      }
    } catch (err) {
      setError(parseFirebaseError(err))
      console.error(err)
      throw err
    }
  }

  const cambiarEstado = async (id, estado) => {
    setError('')
    try {
      await actualizarProveedor(id, { estado })
    } catch (err) {
      setError('Error al actualizar el estado.')
      console.error(err)
    }
  }

  const eliminar = async (id, nombre) => {
    if (!window.confirm(`¿Eliminar a "${nombre}"?`)) return

    setError('')
    try {
      await eliminarProveedor(id)
    } catch (err) {
      setError('Error al eliminar.')
      console.error(err)
    }
  }

  return {
    proveedores,
    cargando,
    error,
    guardar,
    cambiarEstado,
    eliminar,
  }
}
