import { loginAction } from "./actions";

interface LoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function LoginPage({
  searchParams,
}: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-950 px-6">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-stone-900 p-8 shadow-2xl">
        <div className="mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-amber-400">
            EVENTOS
          </p>

          <h1 className="mt-3 text-3xl font-semibold text-white">
            Iniciar sesion
          </h1>

          <p className="mt-2 text-sm text-stone-400">
            Accede al panel de administracion.
          </p>
        </div>

        {error && (
          <div role="alert" className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            Credenciales incorrectas o acceso no autorizado.
          </div>
        )}

        <form action={loginAction} className="space-y-5">
          <div>
            <label htmlFor="email" className="text-sm text-stone-300">
              Correo electronico
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              maxLength={254}
              className="mt-2 w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-3 text-white outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm text-stone-300">
              Contrasena
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={128}
              className="mt-2 w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-3 text-white outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-amber-400 px-4 py-3 font-semibold text-stone-950 transition hover:bg-amber-300"
          >
            Iniciar sesion
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-stone-500">
          Designed &amp; Developed by Kevin Monroy
        </p>
      </section>
    </main>
  );
}
