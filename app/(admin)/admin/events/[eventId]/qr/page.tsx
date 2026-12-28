import { redirect } from "next/navigation";
import { requireAdmin } from "@/server/auth/session";

interface PageProps {
  params: Promise<{ eventId: string }>;
}

export default async function Page({ params }: PageProps) {
  await requireAdmin();
  const { eventId } = await params;
  redirect(`/admin/events/${eventId}`);
}
