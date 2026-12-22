import { createClient } from '@supabase/supabase-js'

const url: unknown = import.meta.env.VITE_SUPABASE_URL
const key: unknown = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** `null` tant que les variables d'environnement ne sont pas renseignées. */
export const supabase =
  typeof url === 'string' && url && typeof key === 'string' && key ? createClient(url, key) : null
