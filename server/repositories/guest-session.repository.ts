import { createClient } from "@/lib/supabase/server";
import { normalizeGuestName } from "@/server/services/guests.service";

export async function findOrCreateAuthenticatedGuest(
  eventId: string,
  userId: string,
  name: string,
  maxAllowed: number
) {
  const supabase = await createClient();

  const { data: existing, error: lookupError } = await supabase
    .from("guests")
    .select("*")
    .eq("event_id", eventId)
    .eq("auth_user_id", userId)
    .maybeSingle();

  if (lookupError) {
    throw new Error("No se pudo consultar el invitado.");
  }

  if (existing) {
    return existing;
  }

  const { data, error } = await supabase
    .from("guests")
    .insert({
      event_id: eventId,
      auth_user_id: userId,
      display_name: name,
      normalized_name: normalizeGuestName(name),
      max_allowed: maxAllowed,
      uploaded_count: 0,
      status: "empty",
    })
    .select("*")
    .single();

  if (error || !data) {
    throw new Error("No se pudo registrar el invitado.");
  }

  return data;
}
