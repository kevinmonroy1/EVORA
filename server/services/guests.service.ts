export const MAX_GUEST_NAME_LENGTH = 100;

export function validateGuestName(value: unknown): string {
  if (typeof value !== "string") {
    throw new Error("Nombre de invitado invalido.");
  }

  const name = value.trim().replace(/\s+/g, " ");

  if (name.length < 2) {
    throw new Error("El nombre debe tener al menos 2 caracteres.");
  }

  if (name.length > MAX_GUEST_NAME_LENGTH) {
    throw new Error("El nombre supera la longitud permitida.");
  }

  if (!/^[\p{L}\p{M} .'-]+$/u.test(name)) {
    throw new Error("El nombre contiene caracteres no permitidos.");
  }

  return name;
}

export function normalizeGuestName(name: string): string {
  return validateGuestName(name)
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

export function canGuestUpload(
  eventActive: boolean,
  guestStatus: string,
  uploadedCount: number,
  maxAllowed: number
): boolean {
  return (
    eventActive &&
    ["empty", "incomplete"].includes(guestStatus) &&
    Number.isSafeInteger(uploadedCount) &&
    Number.isSafeInteger(maxAllowed) &&
    uploadedCount >= 0 &&
    maxAllowed > 0 &&
    uploadedCount < maxAllowed
  );
}
