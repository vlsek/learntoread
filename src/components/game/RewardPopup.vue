<script setup lang="ts">
import { ref, watch } from 'vue'
import Confetti from '@/components/common/Confetti.vue'
import StickerBadge from '@/components/game/StickerBadge.vue'
import { useAudio } from '@/composables/useAudio'
import { stickerById, type Sticker } from '@/data/stickers'
import { useProgressStore } from '@/stores/useProgressStore'

/**
 * Попап «ты получил наклейку»: показывается поверх любого экрана, закрывается тапом
 * (или сам через 3,5 с). Несколько наклеек подряд показываются по очереди.
 */
const progress = useProgressStore()
const audio = useAudio()
const current = ref<Sticker | null>(null)
const burst = ref(0)
let timer = 0

function next(): void {
  window.clearTimeout(timer)
  const id = progress.takeJustEarned()
  current.value = id ? (stickerById(id) ?? null) : null
  if (!current.value) return
  burst.value += 1
  void audio.sayPraise()
  timer = window.setTimeout(next, 3500)
}

watch(
  () => progress.justEarned.length,
  (n) => {
    if (n > 0 && !current.value) next()
  },
  { immediate: true },
)
</script>

<template>
  <Confetti :burst="burst" :big="current?.gold" />
  <Transition name="pop">
    <button
      v-if="current"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      aria-label="Новая наклейка"
      @click="next"
    >
      <span class="block h-64 w-64 animate-wiggle sm:h-80 sm:w-80"><StickerBadge :sticker="current" /></span>
    </button>
  </Transition>
</template>

<style scoped>
.pop-enter-active { transition: opacity .2s ease, transform .3s cubic-bezier(.3, 1.6, .5, 1); }
.pop-leave-active { transition: opacity .15s ease; }
.pop-enter-from { opacity: 0; transform: scale(.6); }
.pop-leave-to { opacity: 0; }
</style>
