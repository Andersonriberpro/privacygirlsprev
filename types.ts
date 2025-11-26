export type GalleryItemType = 'photo' | 'video';

export interface GalleryItem {
  id: number;
  type: GalleryItemType;
  thumbnailUrl: string;
  url: string; // For full-size image or video file
  isLocked: boolean;
}
