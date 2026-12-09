<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Icon from '@/components/common/Icon.vue'
import Crocodile from '@/components/art/Crocodile.vue'
// TODO(агент 3+): здесь будет «Игра»: уровни по буквам и слогам (см. ROADMAP.md, фаза 3).
</script>

<template>
  <main class="flex h-full flex-col items-center justify-center gap-6 p-6">
    <Crocodile mood="sleep" class="h-44 w-60" />
    <RouterLink to="/" class="btn-round bg-white text-4xl" aria-label="Домой"><Icon name="home" /></RouterLink>
  </main>
</template>
