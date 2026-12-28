import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/server/auth/session";
import { getEventById } from "@/server/repositories/events.repository";

interface PageProps {
  params: Promise<{ eventId: string }>;
}

export default async function TrashPage({ params }: PageProps) {
  await requireAdmin();

  const { eventId } = await params;
  const event = await getEventById(eventId);

  if (!event) notFound();

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border bg-white p-6">
        <h1 className="text-2xl font-semibold">Papelera</h1>
        <p className="mt-3 text-stone-600">{event.name}</p>
      </section>

      <section className="rounded-3xl border bg-white p-8 text-center">
        <h2 className="text-lg font-semibold">
          Recuperación no disponible
        </h2>

        <p className="mt-3 text-stone-600">
          El sistema actual no conserva registros eliminados
          en una papelera recuperable.
        </p>

        <Link
          href={`/admin/events/${eventId}/album`}
          className="mt-6 inline-block rounded-xl border px-4 py-3"
        >
          Volver al álbum
        </Link>
      </section>
    </div>
  );
}
