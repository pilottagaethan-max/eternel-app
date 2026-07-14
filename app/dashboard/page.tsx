export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <section className="mx-auto max-w-5xl px-8 py-16">
        <h1 className="text-5xl font-bold text-stone-900">
          Bienvenue dans ÉTERNEL
        </h1>

        <p className="mt-4 text-xl text-stone-600">
          Chaque vie mérite d'être racontée.
        </p>

        <div className="mt-16 rounded-3xl bg-white p-10 shadow-sm">
          <h2 className="text-3xl font-semibold">
            Par quoi souhaites-tu commencer ?
          </h2>

          <div className="mt-10 grid gap-4">
            <button className="rounded-2xl border p-6 text-left transition hover:bg-stone-100">
              Mon enfance
            </button>

            <button className="rounded-2xl border p-6 text-left transition hover:bg-stone-100">
              Ma famille
            </button>

            <button className="rounded-2xl border p-6 text-left transition hover:bg-stone-100">
              Mon parcours
            </button>

            <button className="rounded-2xl border p-6 text-left transition hover:bg-stone-100">
              Mes valeurs
            </button>

            <button className="rounded-2xl border p-6 text-left transition hover:bg-stone-100">
              Un souvenir libre
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
