import { createClient } from "@/lib/supabase/server";
import type { PublicEvent } from "@/types/event";

export async function getPublicEventBySlug(
  slug: string
): Promise<PublicEvent | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .rpc("get_public_event", { event_slug: slug })
    .maybeSingle()
    .overrideTypes<PublicEvent, { merge: false }>();

  if (error || !data) {
    return null;
  }

  return data;
}
