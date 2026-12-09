import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

const KEY = 'learntoread:v1'

interface Saved {
  /** id букв, которые ребёнок уже «прослушал и потрогал». */
  seenLetters: string[]
  stars: number
}

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { seenLetters: [], stars: 0, ...(JSON.parse(raw) as Partial<Saved>) } : { seenLetters: [], stars: 0 }
  } catch {
    return { seenLetters: [], stars: 0 }
  }
}

export const useProgressStore = defineStore('progress', () => {
  const saved = load()
  const seenLetters = ref<string[]>(saved.seenLetters)
  const stars = ref(saved.stars)

  function markSeen(id: string): void {
    if (!seenLetters.value.includes(id)) seenLetters.value.push(id)
  }
  function addStar(): void {
    stars.value += 1
  }

  watch([seenLetters, stars], () => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ seenLetters: seenLetters.value, stars: stars.value }))
    } catch {
      /* приватный режим: прогресс просто не сохранится */
    }
  }, { deep: true })

  return { seenLetters, stars, markSeen, addStar }
})
