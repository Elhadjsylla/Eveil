import type { Session } from '@supabase/supabase-js'
import { supabase } from './supabase'

export type { Session }

export const isConfigured = supabase !== null

/** Appelle `listener` avec la session courante, puis à chaque changement. */
export function watchSession(listener: (session: Session | null) => void): () => void {
  if (!supabase) return () => {}
  const { data } = supabase.auth.onAuthStateChange((_event, session) => listener(session))
  return () => data.subscription.unsubscribe()
}

/** Retourne un message d'erreur en français, ou `null` si la connexion réussit. */
export async function signIn(email: string, password: string): Promise<string | null> {
  if (!supabase) return 'Application non configurée.'
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (!error) return null
  return error.code === 'invalid_credentials'
    ? 'E-mail ou mot de passe incorrect.'
    : 'Connexion impossible. Vérifiez votre réseau puis réessayez.'
}

/** Déconnecte cet appareil seulement. */
export async function signOut(): Promise<void> {
  await supabase?.auth.signOut({ scope: 'local' })
}
