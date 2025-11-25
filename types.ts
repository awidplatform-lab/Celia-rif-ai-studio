export interface ImageState {
  file: File | null;
  previewUrl: string | null;
}

export interface GeneratedImage {
  imageUrl: string;
  timestamp: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  photoUrl?: string;
}

export type EditorMode = 'generate' | 'edit' | 'enhance' | 'video' | 'merge';