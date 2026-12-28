export const PHOTO_BUCKET = "event-photos";

export function validateStoragePath(
  storagePath: string,
  slug: string,
  guestId: string
): void {
  const parts = storagePath.split("/");

  if (
    parts.length !== 3 ||
    parts[0] !== slug ||
    parts[1] !== guestId
  ) {
    throw new Error("Ruta de almacenamiento invalida.");
  }

  if (
    parts.some((part) => !/^[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)?$/.test(part))
  ) {
    throw new Error("Ruta de almacenamiento no permitida.");
  }
}

export function getTrustedPhotoUrl(storagePath: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!baseUrl) {
    throw new Error("Supabase no esta configurado.");
  }

  const parts = storagePath.split("/");

  if (
    parts.length !== 3 ||
    parts.some((part) => !/^[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)?$/.test(part))
  ) {
    throw new Error("Ruta de almacenamiento invalida.");
  }

  const url = new URL(baseUrl);

  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("URL de Supabase invalida.");
  }

  const encodedPath = parts.map(encodeURIComponent).join("/");

  return new URL(
    `/storage/v1/object/public/${PHOTO_BUCKET}/${encodedPath}`,
    url.origin
  ).toString();
}
