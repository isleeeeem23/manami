
export type Language = 'en' | 'fr' | 'ar';

export interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

export interface GeneratedImage {
    id: string;
    base64: string;
    prompt: string;
}
