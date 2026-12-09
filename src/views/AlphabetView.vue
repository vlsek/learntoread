<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Icon from '@/components/common/Icon.vue'
import { VOWELS } from '@/data/letters'
import { useProgressStore } from '@/stores/useProgressStore'

const progress = useProgressStore()
</script>

<template>
  <main class="flex h-full flex-col gap-4 p-4">
    <RouterLink to="/" class="btn-round bg-white text-4xl" aria-label="Домой"><Icon name="home" /></RouterLink>
    <div class="grid flex-1 content-center gap-4 sm:grid-cols-3 grid-cols-2">
      <RouterLink
        v-for="l in VOWELS"
        :key="l.id"
        :to="`/abc/${l.id}`"
        class="relative flex h-32 items-center justify-center rounded-blob text-8xl font-black text-white sm:h-44"
        :style="{ background: l.color, boxShadow: '0 10px 0 0 rgba(0,0,0,.25)' }"
        :aria-label="`Буква ${l.upper}`"
      >
        {{ l.upper }}{{ l.lower }}
        <span v-if="progress.seenLetters.includes(l.id)" class="absolute right-3 top-3 text-4xl"><Icon name="star" /></span>
      </RouterLink>
    </div>
  </main>
</template>
