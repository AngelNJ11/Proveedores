import { Link } from 'react-router-dom'

export default function ProveedorHeader({ total }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
      <div>
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800">
          ← Inicio
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Proveedores</h1>
      </div>
      <span className="inline-flex self-start px-3 py-1 bg-slate-200 text-slate-700 rounded-full text-sm">
        {total} registros
      </span>
    </header>
  )
}
