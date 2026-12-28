import { createClient } from "@/lib/supabase/server";

export async function getGuestIdentity() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    return null;
  }

  return data.user;
}

export async function ensureGuestIdentity() {
  const supabase = await createClient();
  const existingUser = await getGuestIdentity();

  if (existingUser) {
    return existingUser;
  }

  const { data, error } =
    await supabase.auth.signInAnonymously();

  if (error || !data.user) {
    throw new Error(
      "No se pudo iniciar la sesion del invitado."
    );
  }

  return data.user;
}
