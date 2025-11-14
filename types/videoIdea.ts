export interface VideoIdea {
  overview: string;
  proof: string;
  titles: string[];
  thumbnailSuggestions: ThumbnailSuggestion[];
  hook: string;
  value: string;
  cta: string;
  images: ImageData[];
}

export interface ThumbnailSuggestion {
  type: 'text' | 'image';
  content: string; // Text description or base64 image data
}

export interface ImageData {
  name: string;
  data: string; // base64 encoded image
  caption?: string;
}
