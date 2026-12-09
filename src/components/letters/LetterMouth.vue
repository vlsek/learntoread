<script setup lang="ts">
import { computed } from 'vue'
import type { MouthShape } from '@/types/letters'

/**
 * Рот крупным планом: форма губ для звука. Холст 160×120.
 * `active` — рот «говорит»: форма доходит до целевой и чуть пульсирует.
 * При active=false рот закрыт (тонкая улыбка).
 */
const props = defineProps<{ shape: MouthShape; active: boolean; color?: string }>()

const rx = computed(() => (props.active ? 20 + props.shape.w * 46 : 34))
const ry = computed(() => (props.active ? 3 + props.shape.h * 38 : 3))
</script>

<template>
  <svg viewBox="0 0 160 120" class="mouth" :class="{ talking: active }" role="img" aria-label="Как открыть рот">
    <ellipse cx="80" cy="60" :rx="rx + 14" :ry="ry + 12" fill="#fb7185" class="lip" />
    <ellipse cx="80" cy="60" :rx="rx" :ry="ry" fill="#7f1d1d" class="hole" />
    <ellipse
      v-if="shape.tongue === 'back' && active"
      cx="92"
      :cy="60 + ry * 0.35"
      :rx="rx * 0.5"
      :ry="ry * 0.45"
      fill="#f87171"
      class="hole"
    />
    <ellipse v-else-if="active && shape.h > 0.5" cx="80" :cy="60 + ry * 0.45" :rx="rx * 0.55" :ry="ry * 0.4" fill="#f87171" class="hole" />
  </svg>
</template>

<style scoped>
.lip,
.hole {
  transition:
    rx 0.35s ease,
    ry 0.35s ease,
    cy 0.35s ease;
}
.talking {
  animation: pulse 0.9s ease-in-out infinite;
  transform-origin: center;
}
@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
  }
}
@media (prefers-reduced-motion: reduce) {
  .talking {
    animation: none;
  }
}
</style>
