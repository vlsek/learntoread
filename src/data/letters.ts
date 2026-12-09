import type { Letter } from '@/types/letters'

/**
 * Порядок гласных — от самых «видимых» по артикуляции к сложным:
 * А (рот широко) → О (круглый) → У (трубочка) → И (улыбка) → Э → Ы.
 * Я Е Ё Ю добавляем позже, когда ребёнок освоил слоги.
 */
export const VOWELS: Letter[] = [
  { id: 'a', upper: 'А', lower: 'а', sound: 'аааа', mouth: { w: 0.6, h: 1, tongue: 'low' }, color: '#f87171',
    words: [{ id: 'arbuz', word: 'арбуз', at: 0 }, { id: 'aist', word: 'аист', at: 0 }, { id: 'apelsin', word: 'апельсин', at: 0 }] },
  { id: 'o', upper: 'О', lower: 'о', sound: 'оооо', mouth: { w: 0.55, h: 0.8, tongue: 'low' }, color: '#fb923c',
    words: [{ id: 'oblako', word: 'облако', at: 0 }, { id: 'osyol', word: 'осёл', at: 0 }, { id: 'okno', word: 'окно', at: 0 }] },
  { id: 'u', upper: 'У', lower: 'у', sound: 'уууу', mouth: { w: 0.28, h: 0.3, tongue: 'none' }, color: '#4ade80',
    words: [{ id: 'utka', word: 'утка', at: 0 }, { id: 'udochka', word: 'удочка', at: 0 }, { id: 'ulitka', word: 'улитка', at: 0 }] },
  { id: 'i', upper: 'И', lower: 'и', sound: 'иииии', mouth: { w: 1, h: 0.22, lips: 'spread', teeth: true, tongue: 'front' }, color: '#38bdf8',
    words: [{ id: 'igla', word: 'игла', at: 0 }, { id: 'indyuk', word: 'индюк', at: 0 }, { id: 'iney', word: 'иней', at: 0 }] },
  { id: 'e', upper: 'Э', lower: 'э', sound: 'ээээ', mouth: { w: 0.85, h: 0.55, lips: 'spread', teeth: true, tongue: 'low' }, color: '#a78bfa',
    words: [{ id: 'eho', word: 'эхо', at: 0 }, { id: 'eskimo', word: 'эскимо', at: 0 }, { id: 'etazh', word: 'этаж', at: 0 }] },
  { id: 'y', upper: 'Ы', lower: 'ы', sound: 'ыыыы', mouth: { w: 0.8, h: 0.32, lips: 'spread', teeth: true, tongue: 'back' }, color: '#f472b6',
    words: [{ id: 'myshka', word: 'мышка', at: 1 }, { id: 'syr', word: 'сыр', at: 1 }, { id: 'ryba', word: 'рыба', at: 1 }] },
]

export const ALL_LETTERS: Letter[] = [...VOWELS]

export function letterById(id: string): Letter | undefined {
  return ALL_LETTERS.find((l) => l.id === id)
}
