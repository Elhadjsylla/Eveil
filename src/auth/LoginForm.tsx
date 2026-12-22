import { useState, type FormEvent } from 'react'
import { signIn } from '../data/auth'
import { validateCredentials } from './validation'

const field =
  'mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-3 text-base outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/40'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const invalid = validateCredentials(email, password)
    setError(invalid)
    if (invalid) return
    setBusy(true)
    setError(await signIn(email.trim(), password))
    setBusy(false)
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-4 py-8">
      <h1 className="text-center text-3xl font-bold tracking-widest">ÉVEIL</h1>
      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
        <label className="block text-sm text-slate-300">
          Adresse e-mail
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={field}
          />
        </label>
        <label className="block text-sm text-slate-300">
          Mot de passe
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={field}
          />
        </label>
        {error && (
          <p role="alert" className="text-sm text-rose-400">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-indigo-500 py-3 font-semibold text-white hover:bg-indigo-400 disabled:opacity-60"
        >
          {busy ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </main>
  )
}
