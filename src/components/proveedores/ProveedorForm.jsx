import { CATEGORIAS, ESTADOS, INPUT_CLASS } from '../../constants/proveedor'

export default function ProveedorForm({
  form,
  editandoId,
  guardando,
  onChange,
  onSubmit,
  onCancelar,
}) {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 mb-4">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">
        {editandoId ? 'Editar proveedor' : 'Nuevo proveedor'}
      </h2>
      <form onSubmit={onSubmit}>
        <div className="flex flex-col sm:flex-row gap-3 mb-3">
          <input
            name="nombre"
            placeholder="Nombre *"
            value={form.nombre}
            onChange={onChange}
            required
            className={INPUT_CLASS}
          />
          <select name="categoria" value={form.categoria} onChange={onChange} className={INPUT_CLASS}>
            {CATEGORIAS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select name="estado" value={form.estado} onChange={onChange} className={INPUT_CLASS}>
            {ESTADOS.map((est) => (
              <option key={est} value={est}>
                {est}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            name="telefono"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={onChange}
            className={INPUT_CLASS}
          />
          <input
            name="nota"
            placeholder="Nota (ej. entrega los martes)"
            value={form.nota}
            onChange={onChange}
            className={INPUT_CLASS}
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={guardando}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-60"
          >
            {guardando
              ? 'Guardando...'
              : editandoId
                ? 'Guardar cambios'
                : 'Agregar proveedor'}
          </button>
          {editandoId && (
            <button
              type="button"
              onClick={onCancelar}
              className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  )
}
