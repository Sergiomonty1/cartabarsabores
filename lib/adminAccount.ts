/**
 * Cuenta de administrador de la carta (Firebase Authentication, correo y contraseña).
 * Las reglas de Firestore solo dejan escribir la carta a esta cuenta (por su UID),
 * y /api/translate solo traduce para ella. Ninguno de los dos datos es secreto:
 * lo que protege la carta es la contraseña, que no está en el código.
 */
export const ADMIN_EMAIL = 'admin@cartabarsabores.vercel.app'
export const ADMIN_UID = '9rnSwmaCaFVnL8sbg6cFFzwLlC02'
