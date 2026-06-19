export default function Alert({ children, variant = 'error' }) {
  if (variant === 'error') {
    return (
      <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100">
        {children}
      </div>
    )
  }

  return null
}
