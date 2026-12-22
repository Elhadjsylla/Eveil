import { signOut } from '../data/auth'

function Section({ title, empty, className = '' }: { title: string; empty: string; className?: string }) {
  return (
    <section className={`rounded-xl border border-slate-800 bg-slate-900 p-4 ${className}`}>
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-slate-400">{empty}</p>
    </section>
  )
}

export function Dashboard() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-bold tracking-widest">ÉVEIL</h1>
        <button
          type="button"
          onClick={() => void signOut()}
          className="rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800"
        >
          Se déconnecter
        </button>
      </header>
      <main className="mt-6 grid gap-4 md:grid-cols-2">
        <Section title="Objectifs" empty="Aucun objectif pour le moment." className="md:col-span-2" />
        <Section title="Quêtes du jour" empty="Aucune quête pour le moment." />
        <Section title="Progression" empty="Aucune progression pour le moment." />
      </main>
    </div>
  )
}
