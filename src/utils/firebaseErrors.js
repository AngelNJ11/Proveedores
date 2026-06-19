export function parseFirebaseError(err) {
  const msg = err.message || ''

  if (msg.includes('has not been used') || msg.includes('disabled')) {
    return 'Firestore no está activado. Ve a Firebase Console → Firestore Database → Crear base de datos (modo prueba).'
  }

  if (err.code === 'permission-denied') {
    return 'Permiso denegado. En Firestore → Reglas, permite acceso a la colección proveedores.'
  }

  return msg ? `Error de Firebase: ${msg}` : 'Ocurrió un error inesperado.'
}
