// Traduce los códigos de error de Firebase Authentication a mensajes claros
const messages = {
  "auth/email-already-in-use": "Ya existe una cuenta con ese email.",
  "auth/invalid-email": "El email no es válido.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
  "auth/invalid-credential": "Email o contraseña incorrectos.",
  "auth/user-not-found": "Email o contraseña incorrectos.",
  "auth/wrong-password": "Email o contraseña incorrectos.",
  "auth/too-many-requests": "Demasiados intentos. Probá de nuevo en unos minutos.",
  "auth/network-request-failed": "No hay conexión. Revisá tu internet.",
}

export function getAuthErrorMessage(error) {
  return messages[error.code] ?? "Ocurrió un error. Intentá de nuevo."
}
