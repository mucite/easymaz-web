export const LANGS = ['en', 'am'] as const;
export type Lang = (typeof LANGS)[number];
