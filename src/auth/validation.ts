/** Retourne un message d'erreur, ou `null` si la saisie est exploitable. */
export function validateCredentials(email: string, password: string): string | null {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Saisissez une adresse e-mail valide.'
  if (!password) return 'Saisissez votre mot de passe.'
  return null
}
