import { Link } from 'react-router-dom'

export default function FirebaseAlert() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 max-w-md w-full">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">Firebase no configurado</h2>
        <p className="text-slate-600 text-sm mb-4">
          Copia <code className="bg-slate-100 px-1 rounded">.env.example</code> a{' '}
          <code className="bg-slate-100 px-1 rounded">.env</code> y agrega tus credenciales de
          Firebase.
        </p>
        <Link
          to="/"
          className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200"
        >
          Volver
        </Link>
      </div>
    </div>
  )
}
