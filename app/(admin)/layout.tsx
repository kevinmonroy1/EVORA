import { requireAdmin } from "@/server/auth/session";
import { logoutAction } from "@/app/login/actions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b border-white/10 bg-[#101112]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <div>
            <p className="font-medium tracking-[0.3em] text-[#D8BD8B]">
              EVORA
            </p>
            <p className="text-xs text-stone-400">
              {user.email}
            </p>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-xl border border-[#D8BD8B]/40 px-4 py-2 text-sm text-[#D8BD8B] transition hover:bg-white/10"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-6">
        {children}
      </main>
    </div>
  );
}
