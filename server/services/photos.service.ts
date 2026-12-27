export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
] as const;

export const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

export interface PhotoMetadata {
  name: string;
  type: string;
  size: number;
}

export function isAllowedImageType(type: string): boolean {
  return ALLOWED_IMAGE_TYPES.some((allowed) => allowed === type);
}

export function validatePhoto(photo: PhotoMetadata): void {
  if (!photo.name.trim() || photo.name.length > 255) {
    throw new Error("Nombre de archivo invalido.");
  }

  if (!isAllowedImageType(photo.type)) {
    throw new Error("Formato de imagen no permitido.");
  }

  if (
    !Number.isSafeInteger(photo.size) ||
    photo.size <= 0 ||
    photo.size > MAX_IMAGE_SIZE
  ) {
    throw new Error("La fotografia supera el limite permitido o esta vacia.");
  }
}

export function getRemainingPhotoCount(
  uploaded: number,
  maximum: number
): number {
  if (
    !Number.isSafeInteger(uploaded) ||
    !Number.isSafeInteger(maximum) ||
    uploaded < 0 ||
    maximum < 0
  ) {
    throw new Error("Cantidad de fotografias invalida.");
  }

  return Math.max(maximum - uploaded, 0);
}

export function validatePhotoBatch(
  photos: PhotoMetadata[],
  uploaded: number,
  maximum: number
): void {
  if (photos.length === 0) {
    throw new Error("No se seleccionaron fotografias.");
  }

  const remaining = getRemainingPhotoCount(uploaded, maximum);

  if (photos.length > remaining) {
    throw new Error(`Solo puedes subir ${remaining} fotografia(s) mas.`);
  }

  photos.forEach(validatePhoto);
}
