export type EventStatus = "draft" | "active" | "closed";

export interface EventItem {
  id: string;
  slug: string;
  name: string;
  coupleNames: string;
  date: string | null;
  venue: string | null;
  coverImageUrl: string | null;
  status: EventStatus;
  maxPhotosPerGuest: number;
  sharedGalleryEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface PublicEvent {
  id: string;
  slug: string;
  name: string;
  couple_names: string;
  welcome_message: string | null;
  status: EventStatus;
  is_active: boolean;
  max_photos_per_guest: number;
  shared_gallery_enabled: boolean;
}
