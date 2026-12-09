<script setup lang="ts">
import { computed } from 'vue'
import type { LetterWord } from '@/types/letters'
import { wordArt } from './wordArt'

/**
 * Слово-картинка для буквы. Ребёнок слово не читает: тап — голос говорит слово,
 * а нужная буква в нём подсвечивается цветом и подпрыгивает.
 */
const props = defineProps<{ word: LetterWord; color: string; active: boolean }>()
defineEmits<{ (e: 'tap'): void }>()

const art = computed(() => wordArt(props.word.id))
const chars = computed(() => Array.from(props.word.word.toUpperCase()))
const mark = computed(() => chars.value[props.word.at] ?? '')
</script>

<template>
  <button
    type="button"
    class="word-card"
    :class="{ 'is-active': active }"
    :style="{ '--accent': color }"
    :aria-label="word.word"
    @pointerdown.prevent="$emit('tap')"
  >
    <span class="pic">
      <component :is="art" v-if="art" class="h-full w-full" />
      <!-- Запасная картинка, пока нет арта: крупная буква нужного звука -->
      <svg v-else viewBox="0 0 120 90" class="h-full w-full" aria-hidden="true">
        <rect x="6" y="6" width="108" height="78" rx="22" :fill="color" opacity=".18" />
        <text x="60" y="68" text-anchor="middle" font-size="64" font-weight="900" :fill="color">{{ mark }}</text>
      </svg>
    </span>
    <span class="text" aria-hidden="true">
      <span v-for="(ch, i) in chars" :key="i" class="ch" :class="{ hit: i === word.at }">{{ ch }}</span>
    </span>
  </button>
</template>

<style scoped>
.word-card {
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  max-width: 11rem;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  padding: 0.35rem 0.4rem 0.45rem;
  border-radius: 1.5rem;
  background: #fff;
  box-shadow: 0 6px 0 0 rgb(0 0 0 / 22%);
  transition: transform 0.1s ease-out;
  /* Цель касания не меньше 64 px */
  min-height: 4rem;
}
.word-card:active {
  transform: translateY(4px);
  box-shadow: 0 2px 0 0 rgb(0 0 0 / 22%);
}
.word-card:focus-visible {
  outline: 4px solid #38bdf8;
  outline-offset: 2px;
}
.is-active {
  box-shadow:
    0 6px 0 0 rgb(0 0 0 / 22%),
    0 0 0 5px var(--accent);
}
.pic {
  display: block;
  width: 100%;
  height: clamp(2.8rem, 12vh, 5.5rem);
}
.text {
  display: flex;
  justify-content: center;
  max-width: 100%;
  font-size: clamp(0.95rem, 3.4vh, 1.5rem);
  font-weight: 900;
  line-height: 1.1;
  color: #475569;
  letter-spacing: 0.04em;
}
.ch {
  display: inline-block;
}
.hit {
  color: var(--accent);
  font-size: 1.35em;
  line-height: 0.9;
}
.is-active .hit {
  animation: hit-bounce 0.6s ease-in-out infinite;
}
@keyframes hit-bounce {
  50% {
    transform: translateY(-6px) scale(1.15);
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-active .hit {
    animation: none;
  }
}
</style>
