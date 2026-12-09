<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Crocodile from '@/components/art/Crocodile.vue'
import StarCounter from '@/components/game/StarCounter.vue'
import { useAudio } from '@/composables/useAudio'
import { onMounted } from 'vue'

const audio = useAudio()
onMounted(() => audio.greetOnce())
</script>

<template>
  <main class="relative flex h-full flex-col items-center justify-center gap-6 p-6">
    <RouterLink to="/stickers" class="absolute right-4 top-4" aria-label="Альбом наклеек"><StarCounter /></RouterLink>
    <Crocodile mood="happy" :mouth="0.2" class="h-44 w-60" />
    <div class="flex w-full max-w-3xl flex-col gap-6 sm:flex-row">
      <!-- Ребёнок не читает: у кнопок нет текста, только огромный значок и цвет. Подписи — для родителей и скринридера. -->
      <RouterLink to="/abc" class="btn-kid flex-1 bg-grape shadow-kid-purple" aria-label="Азбука">
        <span class="text-7xl">А О У</span>
      </RouterLink>
      <RouterLink to="/play" class="btn-kid flex-1 bg-grass shadow-kid-green" aria-label="Играть">
        <span class="text-7xl">▶</span>
      </RouterLink>
    </div>
  </main>
</template>
