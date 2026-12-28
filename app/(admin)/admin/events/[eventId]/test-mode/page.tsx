import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/server/auth/session";
import { getEventById } from "@/server/repositories/events.repository";

interface PageProps {
  params: Promise<{ eventId: string }>;
}

export default async function TestModePage({ params }: PageProps) {
  await requireAdmin();

  const { eventId } = await params;
  const event = await getEventById(eventId);

  if (!event) notFound();

  const routes = [
    { label: "Bienvenida", href: `/${event.slug}` },
    { label: "Registro de invitado", href: `/${event.slug}/enter` },
    { label: "Galería compartida", href: `/${event.slug}/shared` },
    { label: "Evento cerrado", href: `/${event.slug}/closed` },
    { label: "Confirmación final", href: `/${event.slug}/done` },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border bg-white p-6">
        <h1 className="text-2xl font-semibold">
          Verificación de pantallas
        </h1>
        <p className="mt-3 text-stone-600">{event.name}</p>
        <Link
          href={`/admin/events/${eventId}`}
          className="mt-4 inline-block rounded-xl border px-4 py-2"
        >
          Volver al evento
        </Link>
      </section>

      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
        Los enlaces utilizan el evento real. No existe un entorno
        aislado de pruebas y las cargas pueden modificar datos.
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border bg-white p-5 hover:bg-stone-50"
          >
            {route.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
