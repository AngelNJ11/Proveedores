import { ESTADOS } from '../../constants/proveedor'

export default function ProveedorList({ proveedores, cargando, onEditar, onCambiarEstado, onEliminar }) {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">Listado</h2>
      {cargando ? (
        <p className="text-slate-400 text-sm">Cargando...</p>
      ) : proveedores.length === 0 ? (
        <p className="text-slate-400 text-sm">No hay proveedores. Agrega el primero arriba.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left py-2 pr-3 text-slate-500 font-medium">Nombre</th>
                <th className="text-left py-2 pr-3 text-slate-500 font-medium">Categoría</th>
                <th className="text-left py-2 pr-3 text-slate-500 font-medium">Teléfono</th>
                <th className="text-left py-2 pr-3 text-slate-500 font-medium">Nota</th>
                <th className="text-left py-2 pr-3 text-slate-500 font-medium">Estado</th>
                <th className="py-2"></th>
              </tr>
            </thead>
            <tbody>
              {proveedores.map((p) => (
                <tr key={p.id} className="border-b border-slate-50">
                  <td className="py-2.5 pr-3 text-slate-900">{p.nombre}</td>
                  <td className="py-2.5 pr-3 text-slate-600">{p.categoria}</td>
                  <td className="py-2.5 pr-3 text-slate-600">{p.telefono || '—'}</td>
                  <td className="py-2.5 pr-3 text-slate-600">{p.nota || '—'}</td>
                  <td className="py-2.5 pr-3">
                    <select
                      value={p.estado}
                      onChange={(e) => onCambiarEstado(p.id, e.target.value)}
                      className={`px-2 py-1 border border-slate-200 rounded text-xs ${
                        p.estado === 'activo' ? 'text-green-700' : 'text-slate-400'
                      }`}
                    >
                      {ESTADOS.map((est) => (
                        <option key={est} value={est}>
                          {est}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2.5">
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEditar(p)}
                        className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs hover:bg-slate-200"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => onEliminar(p.id, p.nombre)}
                        className="px-2 py-1 bg-red-50 text-red-700 rounded text-xs hover:bg-red-100"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
