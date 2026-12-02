
function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6">
      <section className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
          ASCEND
        </p>

        <h1 className="mb-3 text-3xl font-bold text-white">
          Tu progreso comienza aquí
        </h1>

        <p className="mb-6 text-slate-400">
          Cada pequeño paso cuenta. Construye hábitos, completa misiones y
          consigue experiencia.
        </p>

        <button
          type="button"
          className="rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-500"
        >
          Comenzar
        </button>
      </section>
    </main>
  )
}

export default App
