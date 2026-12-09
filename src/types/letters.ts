/** Форма рта при произнесении звука: рисуется в LetterMouth.vue. */
export interface MouthShape {
  /** Ширина губ (полуось, 0…1). */
  w: number
  /** Раскрытие рта по вертикали (полуось, 0…1). */
  h: number
  /** Губы: round — кружок (О, У), spread — растянуты (И, Э, Ы). По умолчанию round. */
  lips?: 'round' | 'spread'
  /** Показывать зубы (когда рот растянут). */
  teeth?: boolean
  /**
   * Язык: low — лежит внизу (А, Э), front — плоско у нижних зубов (И),
   * back — отодвинут и поднят горкой (Ы), none — не показываем.
   */
  tongue?: 'low' | 'front' | 'back' | 'none'
}

export interface LetterWord {
  /** Латиницей (arbuz, aist…): имя озвучки `word-<id>.mp3` и картинки `art/words/<id>.vue`. */
  id: string
  /** Слово без чтения: ребёнку его читает голос. */
  word: string
  /** Слог/звук выделяем цветом (индекс буквы в слове). */
  at: number
}

export interface Letter {
  /** Латиницей: a, o, u… Идёт в маршрут и в имена аудиофайлов. */
  id: string
  /** Заглавная буква. */
  upper: string
  lower: string
  /** Что произносит крокодил (протяжно): «аааа». */
  sound: string
  mouth: MouthShape
  color: string
  words: LetterWord[]
}

export type LetterGroup = 'vowels' | 'consonants'
