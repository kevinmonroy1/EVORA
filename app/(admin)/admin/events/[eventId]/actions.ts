"use server";

import { requireAdmin } from "@/server/auth/session";

import { revalidatePath } from "next/cache";
import { updateEventStatus } from "@/server/repositories/events.repository";

// 🔥 ACTIVAR / DESACTIVAR EVENTO
export async function toggleEventStatusAction(
  eventId: string,
  nextIsActive: boolean
) {
  await requireAdmin();

  await updateEventStatus(eventId, nextIsActive);

  revalidatePath(`/admin/events/${eventId}`);
}