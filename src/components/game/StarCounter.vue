<script setup lang="ts">
import Icon from '@/components/common/Icon.vue'
import { useProgressStore } from '@/stores/useProgressStore'

/** Звёзды: ребёнок не читает числа, поэтому до 5 звёзд рисуем штучно, дальше — одна звезда и цифра для родителей. */
const progress = useProgressStore()
</script>

<template>
  <div class="flex items-center gap-1 rounded-full bg-white/90 px-4 py-2 text-4xl shadow-lg" :aria-label="`Звёзд: ${progress.stars}`">
    <template v-if="progress.stars <= 5">
      <Icon v-for="n in progress.stars" :key="n" name="star" />
      <span v-if="progress.stars === 0" class="opacity-30"><Icon name="star" /></span>
    </template>
    <template v-else>
      <Icon name="star" />
      <span class="text-3xl font-black text-slate-600">{{ progress.stars }}</span>
    </template>
  </div>
</template>
