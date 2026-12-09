import { VOWELS } from '@/data/letters'

/** Наклейка альбома. Каждая гласная даёт свою наклейку, «все гласные» — золотую. */
export interface Sticker {
  id: string
  /** Буква на наклейке (для гласных) или пусто. */
  glyph: string
  color: string
  /** Особая наклейка: рисуется с короной/звездой. */
  gold?: boolean
}

export const ALL_VOWELS_STICKER_ID = 'all-vowels'

export const STICKERS: Sticker[] = [
  ...VOWELS.map((l) => ({ id: `vowel-${l.id}`, glyph: l.upper, color: l.color })),
  { id: ALL_VOWELS_STICKER_ID, glyph: '★', color: '#facc15', gold: true },
]

export function stickerById(id: string): Sticker | undefined {
  return STICKERS.find((s) => s.id === id)
}
