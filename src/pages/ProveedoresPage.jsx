import { useState } from 'react'
import { isFirebaseConfigured } from '../config/firebase'
import { FORM_INICIAL } from '../constants/proveedor'
import Alert from '../components/ui/Alert'
import FirebaseAlert from '../components/proveedores/FirebaseAlert'
import ProveedorForm from '../components/proveedores/ProveedorForm'
import ProveedorHeader from '../components/proveedores/ProveedorHeader'
import ProveedorList from '../components/proveedores/ProveedorList'
import { useProveedores } from '../hooks/useProveedores'

export default function ProveedoresPage() {
  const { proveedores, cargando, error, guardar, cambiarEstado, eliminar } = useProveedores()
  const [form, setForm] = useState(FORM_INICIAL)
  const [editandoId, setEditandoId] = useState(null)
  const [guardando, setGuardando] = useState(false)

  if (!isFirebaseConfigured) {
    return <FirebaseAlert />
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const cancelarEdicion = () => {
    setEditandoId(null)
    setForm(FORM_INICIAL)
  }

  const editar = (proveedor) => {
    setEditandoId(proveedor.id)
    setForm({
      nombre: proveedor.nombre || '',
      categoria: proveedor.categoria || 'Oficina',
      telefono: proveedor.telefono || '',
      nota: proveedor.nota || '',
      estado: proveedor.estado || 'activo',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.nombre.trim()) return

    setGuardando(true)

    const datos = {
      nombre: form.nombre.trim(),
      categoria: form.categoria,
      telefono: form.telefono.trim(),
      nota: form.nota.trim(),
      estado: form.estado,
    }

    try {
      await guardar(datos, editandoId)
      if (editandoId) {
        cancelarEdicion()
      } else {
        setForm(FORM_INICIAL)
      }
    } catch {
      // El hook ya maneja el mensaje de error
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <ProveedorHeader total={proveedores.length} />
        {error && <Alert>{error}</Alert>}
        <ProveedorForm
          form={form}
          editandoId={editandoId}
          guardando={guardando}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancelar={cancelarEdicion}
        />
        <ProveedorList
          proveedores={proveedores}
          cargando={cargando}
          onEditar={editar}
          onCambiarEstado={cambiarEstado}
          onEliminar={eliminar}
        />
      </div>
    </div>
  )
}
