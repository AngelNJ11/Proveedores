import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/80 p-8 md:p-12 max-w-lg w-full text-center border border-slate-100 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          ProveedorList
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8">
          Centraliza los contactos de tus proveedores en un solo lugar. Agrega, consulta y
          actualiza el estado sin Excel ni WhatsApp.
        </p>
        <Link
          to="/proveedores"
          className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:shadow-blue-500/30 active:scale-[0.98] transition-all duration-200"
        >
          Ver proveedores
        </Link>
      </div>
    </div>
  )
}
