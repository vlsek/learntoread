<script setup lang="ts">
import type { Sticker } from '@/data/stickers'

/** Одна наклейка, SVG 120×120. Не полученная — серый силуэт. */
defineProps<{ sticker: Sticker; locked?: boolean }>()
</script>

<template>
  <svg viewBox="0 0 120 120" class="h-full w-full" role="img" :aria-label="locked ? 'Наклейка ещё не получена' : `Наклейка ${sticker.glyph}`">
    <circle cx="60" cy="62" r="52" fill="rgba(0,0,0,.18)" />
    <circle cx="60" cy="58" r="52" :fill="locked ? '#cbd5e1' : '#fff'" />
    <circle cx="60" cy="58" r="43" :fill="locked ? '#94a3b8' : sticker.color" />
    <template v-if="!locked">
      <path v-if="sticker.gold" d="M60 24l9.5 19.7 21.7 2.9-15.9 15.2 4 21.5L60 72.8 40.7 83.3l4-21.5L28.8 46.6l21.7-2.9z" fill="#fff" stroke="#d97706" stroke-width="4" stroke-linejoin="round" />
      <text v-else x="60" y="80" text-anchor="middle" font-size="62" font-weight="900" fill="#fff">{{ sticker.glyph }}</text>
    </template>
    <text v-else x="60" y="76" text-anchor="middle" font-size="48" font-weight="900" fill="#e2e8f0">?</text>
  </svg>
</template>
