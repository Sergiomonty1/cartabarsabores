import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { app } from './firebase'
import { ADMIN_EMAIL, ADMIN_UID } from './adminAccount'

/**
 * Inicio de sesión del panel admin con la cuenta de Firebase de la carta.
 * Va aparte de firebase.ts para que la carta pública no cargue Firebase Auth.
 * La sesión se queda guardada en el navegador: la contraseña solo se pone una vez por móvil.
 */
export const auth = getAuth(app)

/** Avisa con true/false cada vez que cambia la sesión (solo cuenta la cuenta de la carta). */
export function watchAdmin(onChange: (isAdmin: boolean) => void): () => void {
  return onAuthStateChanged(auth, (user) => onChange(!!user && user.uid === ADMIN_UID))
}

export async function adminSignIn(password: string): Promise<void> {
  await signInWithEmailAndPassword(auth, ADMIN_EMAIL, password)
}

export async function adminSignOut(): Promise<void> {
  await signOut(auth)
}

/** Token de la sesión para /api/translate (o null si no hay sesión). */
export async function adminIdToken(): Promise<string | null> {
  return auth.currentUser ? auth.currentUser.getIdToken() : null
}

/** Mensaje claro para los errores de inicio de sesión de Firebase. */
export function signInErrorMessage(err: unknown): string {
  const code = (err as { code?: string })?.code ?? ''
  if (code === 'auth/too-many-requests') return 'Demasiados intentos. Espera unos minutos.'
  if (code === 'auth/network-request-failed') return 'Sin conexión. Prueba otra vez.'
  return 'Contraseña incorrecta'
}
