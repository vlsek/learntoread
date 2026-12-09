<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Icon from '@/components/common/Icon.vue'
import StarCounter from '@/components/game/StarCounter.vue'
import StickerBadge from '@/components/game/StickerBadge.vue'
import { STICKERS } from '@/data/stickers'
import { useProgressStore } from '@/stores/useProgressStore'

/** Альбом наклеек: полученные цветные, остальные — серые силуэты. */
const progress = useProgressStore()
</script>

<template>
  <main class="flex h-full flex-col gap-4 p-4">
    <div class="flex items-center justify-between">
      <RouterLink to="/" class="btn-round bg-white text-4xl" aria-label="Домой"><Icon name="home" /></RouterLink>
      <StarCounter />
    </div>
    <div class="grid flex-1 grid-cols-3 content-center gap-4 sm:grid-cols-4">
      <div v-for="s in STICKERS" :key="s.id" class="mx-auto aspect-square w-full max-w-[9rem]">
        <StickerBadge :sticker="s" :locked="!progress.stickers.includes(s.id)" />
      </div>
    </div>
  </main>
</template>
