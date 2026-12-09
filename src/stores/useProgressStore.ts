import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { VOWELS } from '@/data/letters'
import { ALL_VOWELS_STICKER_ID } from '@/data/stickers'

const KEY = 'learntoread:v1'

interface Saved {
  /** id букв, которые ребёнок уже «прослушал и потрогал». */
  seenLetters: string[]
  stars: number
  /** id полученных наклеек (см. src/data/stickers.ts). */
  stickers: string[]
}

const EMPTY = (): Saved => ({ seenLetters: [], stars: 0, stickers: [] })

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...EMPTY(), ...(JSON.parse(raw) as Partial<Saved>) } : EMPTY()
  } catch {
    return EMPTY()
  }
}

export const useProgressStore = defineStore('progress', () => {
  const saved = load()
  const seenLetters = ref<string[]>(saved.seenLetters)
  const stars = ref(saved.stars)
  const stickers = ref<string[]>(saved.stickers)
  /** Очередь наклеек, о которых ещё не показали радостный попап (в localStorage не пишется). */
  const justEarned = ref<string[]>([])

  const allVowelsSeen = computed(() => VOWELS.every((l) => seenLetters.value.includes(l.id)))

  function addStar(): void {
    stars.value += 1
  }
  /** Выдаёт наклейку один раз и ставит её в очередь на показ. */
  function award(id: string): boolean {
    if (stickers.value.includes(id)) return false
    stickers.value.push(id)
    justEarned.value.push(id)
    return true
  }
  function markSeen(id: string): void {
    if (seenLetters.value.includes(id)) return
    seenLetters.value.push(id)
    addStar()
    award(`vowel-${id}`)
    if (allVowelsSeen.value) {
      addStar()
      award(ALL_VOWELS_STICKER_ID)
    }
  }
  /** Забирает следующую наклейку из очереди попапа. */
  function takeJustEarned(): string | undefined {
    return justEarned.value.shift()
  }
  function reset(): void {
    seenLetters.value = []
    stars.value = 0
    stickers.value = []
    justEarned.value = []
  }

  watch([seenLetters, stars, stickers], () => {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ seenLetters: seenLetters.value, stars: stars.value, stickers: stickers.value }),
      )
    } catch {
      /* приватный режим: прогресс просто не сохранится */
    }
  }, { deep: true })

  return { seenLetters, stars, stickers, justEarned, allVowelsSeen, markSeen, addStar, award, takeJustEarned, reset }
})
