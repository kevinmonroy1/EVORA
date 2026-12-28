import Link from "next/link";

interface ClosedPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ClosedPage({
  params,
}: ClosedPageProps) {
  const { slug } = await params;

  return (
    <main className="wedding-shell">
      <div className="wedding-container">
        <section className="wedding-card p-8 text-center">
          <p className="wedding-label">Recuerdos del evento</p>

          <h1 className="mt-4 text-3xl wedding-title">
            Evento cerrado
          </h1>

          <div className="wedding-divider mt-5" />

          <p className="mt-5 leading-8 wedding-muted">
            Este evento ya no recibe nuevas fotografias.
            Gracias por formar parte de sus recuerdos.
          </p>

          <Link
            href={`/${slug}`}
            className="wedding-button-secondary mt-6 inline-flex px-6 py-3"
          >
            Volver al inicio
          </Link>
        </section>
      </div>
    </main>
  );
}
