import { redirect } from "next/navigation";
import { requireAdmin } from "@/server/auth/session";

export default async function Page() {
  await requireAdmin();
  redirect("/admin/events/new");
}
