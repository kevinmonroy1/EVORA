import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  QrCode,
  Images,
  Diamond,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Gestion de eventos",
    description:
      "Organiza tus eventos y administra la participacion de los invitados.",
  },
  {
    icon: QrCode,
    title: "Acceso mediante QR",
    description:
      "Simplifica el acceso de los invitados mediante codigos QR.",
  },
  {
    icon: Images,
    title: "Recuerdos compartidos",
    description:
      "Reune las fotografias y conserva los momentos especiales.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#101112] text-[#F5F2EC]">
      <div className="mx-auto max-w-6xl px-6">
        <header className="flex items-center justify-between border-b border-white/10 py-6">
          <Link href="/" className="flex items-center gap-3">
            <Diamond className="h-7 w-7 text-[#D8BD8B]" />
            <span className="text-xl font-medium tracking-[0.3em] text-[#D8BD8B]">
              EVORA
            </span>
          </Link>

          <Link
            href="/login"
            className="rounded-xl border border-[#D8BD8B]/40 px-4 py-2 text-sm text-[#D8BD8B] transition hover:bg-white/5"
          >
            Iniciar sesión
          </Link>
        </header>

        <section className="mx-auto max-w-3xl py-24 text-center md:py-32">
          <p className="text-xs uppercase tracking-[0.3em] text-[#D8BD8B]">
            Event Management Platform
          </p>

          <h1 className="mt-8 text-5xl leading-tight md:text-7xl">
            Grandes momentos.
            <span className="block text-[#D8BD8B]">
              Recuerdos eternos.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-stone-400">
            Gestiona eventos y reúne los recuerdos de quienes
            los hacen especiales, en un solo lugar.
          </p>

          <Link
            href="/admin/events"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#D8BD8B] px-6 py-4 font-medium text-[#101112] transition hover:bg-[#E7D1A9]"
          >
            Acceder al panel
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>

        <section className="grid gap-4 pb-20 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-[#191A1C] p-7 transition hover:border-[#D8BD8B]/40"
            >
              <feature.icon className="h-8 w-8 text-[#D8BD8B]" />
              <h2 className="mt-5 text-xl">
                {feature.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-400">
                {feature.description}
              </p>
            </article>
          ))}
        </section>

        <footer className="flex flex-col gap-3 border-t border-white/10 py-8 text-xs text-stone-400 sm:flex-row sm:justify-between">
          <p>EVORA - Connecting people through moments.</p>
          <p>Developed by Kevin Monroy</p>
        </footer>
      </div>
    </main>
  );
}
