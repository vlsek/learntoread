<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import Crocodile from '@/components/art/Crocodile.vue'
import Icon from '@/components/common/Icon.vue'
import LetterMouth from '@/components/letters/LetterMouth.vue'
import WordCard from '@/components/letters/WordCard.vue'
import { useAudio } from '@/composables/useAudio'
import { VOWELS, letterById } from '@/data/letters'
import type { LetterWord } from '@/types/letters'
import { useProgressStore } from '@/stores/useProgressStore'

/**
 * Одна гласная. Сцена 440×320: слева буква на карточке, справа крокодил.
 * Тап на букву или на крокодила: звук протяжно, рот открывается как надо, крокодил «поёт».
 * Без чтения и без ошибок: ребёнок только слушает и повторяет.
 */
const route = useRoute()
const router = useRouter()
const audio = useAudio()
const progress = useProgressStore()

const letter = computed(() => letterById(String(route.params.id)) ?? VOWELS[0])
const idx = computed(() => VOWELS.findIndex((l) => l.id === letter.value.id))
const talking = ref(false)
/** Слово, которое сейчас звучит: его буква подсвечена. */
const activeWord = ref<string | null>(null)
let timer = 0
let wordTimer = 0

async function sing(): Promise<void> {
  window.clearTimeout(timer)
  talking.value = true
  progress.markSeen(letter.value.id)
  // TODO(агент 2): записать letter-<id>.mp3 (протяжный звук); пока читает синтез.
  await audio.sayLine(`letter-${letter.value.id}`, letter.value.sound)
  timer = window.setTimeout(() => (talking.value = false), 400)
}

/** Тап на слово-картинку: голос называет слово, буква в нём подсвечивается. */
async function sayWord(w: LetterWord): Promise<void> {
  window.clearTimeout(wordTimer)
  activeWord.value = w.id
  // TODO(агент 2): записать word-<id>.mp3; пока читает синтез.
  await audio.sayLine(`word-${w.id}`, w.word)
  wordTimer = window.setTimeout(() => (activeWord.value = null), 700)
}

function go(step: number): void {
  const next = VOWELS[(idx.value + step + VOWELS.length) % VOWELS.length]
  talking.value = false
  activeWord.value = null
  void router.replace(`/abc/${next.id}`)
}

onBeforeUnmount(() => {
  window.clearTimeout(timer)
  window.clearTimeout(wordTimer)
})
</script>

<template>
  <main class="flex h-full flex-col items-center justify-between gap-2 p-4">
    <div class="flex w-full items-center justify-between">
      <RouterLink to="/abc" class="btn-round bg-white text-4xl" aria-label="Назад"><Icon name="back" /></RouterLink>
      <div class="flex gap-3">
        <button class="btn-round bg-white text-4xl" aria-label="Предыдущая" @click="go(-1)"><Icon name="left" /></button>
        <button class="btn-round bg-white text-4xl" aria-label="Следующая" @click="go(1)"><Icon name="right" /></button>
      </div>
    </div>

    <svg viewBox="0 0 440 320" class="min-h-0 w-full max-w-3xl flex-1" role="img" :aria-label="`Буква ${letter.upper}`">
      <g class="cursor-pointer" @pointerdown="sing">
        <rect x="14" y="30" width="180" height="200" rx="36" :fill="letter.color" />
        <text x="104" y="170" text-anchor="middle" font-size="130" font-weight="900" fill="#fff">{{ letter.upper }}</text>
        <text x="104" y="215" text-anchor="middle" font-size="40" font-weight="900" fill="#fff" opacity=".85">{{ letter.lower }}</text>
      </g>
      <g class="cursor-pointer" @pointerdown="sing">
        <Crocodile x="215" y="40" width="215" height="160" mood="happy" :mouth="talking ? letter.mouth.h : 0" />
      </g>
      <foreignObject x="215" y="205" width="215" height="110">
        <div class="flex h-full w-full items-center justify-center">
          <LetterMouth :shape="letter.mouth" :active="talking" class="h-full w-auto" />
        </div>
      </foreignObject>
      <foreignObject x="14" y="240" width="180" height="70">
        <button class="btn-round h-16 w-16 bg-sunny text-4xl" aria-label="Послушать" @pointerdown="sing"><Icon name="sound" /></button>
      </foreignObject>
    </svg>

    <div class="flex w-full max-w-3xl items-stretch justify-center gap-3">
      <WordCard
        v-for="w in letter.words"
        :key="`${letter.id}-${w.id}`"
        :word="w"
        :color="letter.color"
        :active="activeWord === w.id"
        @tap="sayWord(w)"
      />
    </div>
  </main>
</template>
