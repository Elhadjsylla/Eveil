import { useEffect, useState } from 'react'
import { LoginForm } from './auth/LoginForm'
import { Dashboard } from './dashboard/Dashboard'
import { isConfigured, watchSession, type Session } from './data/auth'

export function App() {
  // `undefined` : session pas encore lue.
  const [session, setSession] = useState<Session | null | undefined>(undefined)

  useEffect(() => watchSession(setSession), [])

  if (!isConfigured) {
    return (
      <p role="alert" className="p-6 text-center">
        Application non configurée : renseignez le fichier .env.local (voir .env.example).
      </p>
    )
  }
  if (session === undefined) return <p className="p-6 text-center text-slate-400">Chargement…</p>
  return session ? <Dashboard /> : <LoginForm />
}
