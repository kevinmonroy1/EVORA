"use server";

import { getGuestIdentity } from "@/server/auth/guest-session";

import { revalidatePath } from "next/cache";
import {
  validateStoragePath,
  getTrustedPhotoUrl,
  PHOTO_BUCKET,
} from "@/server/services/storage.service";
import {
  validatePhotoBatch,
  getRemainingPhotoCount,
} from "@/server/services/photos.service";
import { redirect } from "next/navigation";
import { getPublicEventBySlug } from "@/server/repositories/public-events.repository";
import {
  getGuestById,
  updateGuestUploadProgress,
} from "@/server/repositories/guests.repository";
import {
  countUploadedPhotosByGuest,
  createPhotoRecords,
} from "@/server/repositories/photos.repository";
import { uploadFromUrlToDrive } from "@/lib/google-drive";

function getFileExtension(filename: string) {
  const lastDotIndex = filename.lastIndexOf(".");
  if (lastDotIndex === -1) return null;
  return filename.slice(lastDotIndex + 1).toLowerCase();
}

export async function uploadGuestPhotosAction(
  slug: string,
  guestId: string,
  filesData: Array<{
    name: string;
    type: string;
    size: number;
    storagePath: string;
    publicUrl: string;
  }>
) {
  if (!filesData || filesData.length === 0) {
    throw new Error("No se recibieron fotos para registrar.");
  }

  const event = await getPublicEventBySlug(slug);

  if (!event) {
    throw new Error("El evento no existe.");
  }

  if (!event.is_active) {
    throw new Error("El evento no se encuentra activo.");
  }

  const user = await getGuestIdentity();

  if (!user) {
    throw new Error("Sesion de invitado no disponible.");
  }

  const guest = await getGuestById(guestId);

  if (!guest || guest.auth_user_id !== user.id) {
    throw new Error("No tienes permiso para realizar esta carga.");
  }

  if (!guest || guest.event_id !== event.id) {
    throw new Error("El invitado no pertenece a este evento.");
  }

  if (guest.status === "blocked") {
    throw new Error("Este invitado no tiene permiso para subir fotos.");
  }

  const currentUploaded = guest.uploaded_count ?? 0;
  const maxAllowed = guest.max_allowed ?? event.max_photos_per_guest;
  const remainingCount = getRemainingPhotoCount(currentUploaded, maxAllowed);

  if (remainingCount <= 0) {
    redirect(`/${slug}/done`);
  }

  validatePhotoBatch(filesData, currentUploaded, maxAllowed);

  for (const file of filesData) {
    validateStoragePath(file.storagePath, slug, guest.id);
  }

  const uniquePaths = new Set(
    filesData.map((file) => file.storagePath)
  );

  if (uniquePaths.size !== filesData.length) {
    throw new Error("Se detectaron fotografias duplicadas.");
  }

  // 👉 CREAR REGISTROS
  const records = filesData.map((file) => ({
    eventId: event.id,
    guestId: guest.id,
    originalFilename: file.name,
    storedFilename: file.storagePath.split("/").pop() || file.name,
    mimeType: file.type || null,
    extension: getFileExtension(file.name),
    sizeBytes: typeof file.size === "number" ? file.size : null,
    storageBucket: PHOTO_BUCKET,
    storagePath: file.storagePath,
    publicUrl: getTrustedPhotoUrl(file.storagePath),
  }));

  await createPhotoRecords(records);

  // 👉 BACKUP DRIVE
  for (const file of filesData) {
    try {
      await uploadFromUrlToDrive(
        getTrustedPhotoUrl(file.storagePath),
        file.name,
        file.type || "image/jpeg"
      );
    } catch (error) {
      console.error(
        `Error subiendo "${file.name}" a Drive:`,
        error
      );
    }
  }

  // 👉 ACTUALIZAR CONTADOR
  const nextUploadedCount = await countUploadedPhotosByGuest(guest.id);

  await updateGuestUploadProgress(
    guest.id,
    nextUploadedCount,
    maxAllowed
  );

  // 👉 REVALIDAR
  revalidatePath(`/${slug}/upload`);
  revalidatePath(`/${slug}/shared`);
  revalidatePath(`/${slug}`);

  // 🔥 REDIRECCIÓN FINAL (CLAVE)
  if (nextUploadedCount >= maxAllowed) {
    redirect(`/${slug}/done`);
  }
}