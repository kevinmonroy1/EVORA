import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/server/auth/session";
import { getEventById } from "@/server/repositories/events.repository";
import { getGuestsByEvent } from "@/server/repositories/guests.repository";
import { countFailedPhotosByEvent } from "@/server/repositories/photos.repository";

interface PageProps {
  params: Promise<{ eventId: string }>;
}

export default async function IncidentsPage({ params }: PageProps) {
  await requireAdmin();

  const { eventId } = await params;
  const event = await getEventById(eventId);

  if (!event) notFound();

  const [guests, failedPhotos] = await Promise.all([
    getGuestsByEvent(eventId),
    countFailedPhotosByEvent(eventId),
  ]);

  const blockedGuests = guests.filter(
    (guest) => guest.status === "blocked"
  );

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <p className="text-sm uppercase tracking-widest text-stone-500">
          Supervisión
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-stone-900">
          Incidencias
        </h1>
        <p className="mt-3 text-stone-600">{event.name}</p>
        <Link
          href={`/admin/events/${eventId}`}
          className="mt-4 inline-block rounded-2xl border px-4 py-2"
        >
          Volver al evento
        </Link>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-3xl border bg-white p-6">
          <p className="text-sm text-stone-500">
            Invitados bloqueados
          </p>
          <p className="mt-2 text-3xl font-semibold">
            {blockedGuests.length}
          </p>
        </section>
        <section className="rounded-3xl border bg-white p-6">
          <p className="text-sm text-stone-500">
            Fotografías con errores registrados
          </p>
          <p className="mt-2 text-3xl font-semibold">
            {failedPhotos}
          </p>
        </section>
      </div>

      <section className="rounded-3xl border bg-white p-6">
        <h2 className="text-lg font-semibold">
          Invitados bloqueados
        </h2>

        {blockedGuests.length === 0 ? (
          <p className="mt-4 text-stone-600">
            No hay invitados bloqueados.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {blockedGuests.map((guest) => (
              <Link
                key={guest.id}
                href={`/admin/events/${eventId}/guests/${guest.id}`}
                className="block rounded-xl border p-4"
              >
                {guest.display_name}
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
