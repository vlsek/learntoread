<script setup lang="ts">
import { computed } from 'vue'
import type { MouthShape } from '@/types/letters'

/**
 * Рот крупным планом: форма губ, зубы и язык для звука. Холст 160×120, вид спереди.
 * `active` — рот «говорит»: форма доходит до целевой и чуть пульсирует.
 * При active=false рот закрыт (тонкая улыбка).
 *
 * А, О — круглый рот, язык лежит внизу. У — маленький кружок.
 * И — широкая улыбка, зубы, язык плоско у нижних зубов.
 * Э — рот пошире, зубы, язык внизу.
 * Ы — как И, но язык отодвинут и поднят горкой: между зубами виден тёмный просвет.
 */
const props = defineProps<{ shape: MouthShape; active: boolean; color?: string }>()

const CX = 80
const CY = 60

const spread = computed(() => props.shape.lips === 'spread')
const rx = computed(() => (props.active ? 20 + props.shape.w * 46 : 34))
const ry = computed(() => (props.active ? 3 + props.shape.h * 38 : 3))
const tongue = computed(() => (props.active ? (props.shape.tongue ?? 'none') : 'none'))
const showTeeth = computed(() => props.active && !!props.shape.teeth)

/**
 * Верхние и нижние зубы: полоски вдоль краёв рта. Концы подрезаны под скругление
 * «таблетки» рта, чтобы зубы не торчали за губы.
 */
const toothH = computed(() => Math.min(ry.value * 0.3, 8))
const toothHalf = computed(() => {
  const r = ry.value
  return Math.max(4, rx.value - r + Math.sqrt(Math.max(0, 3 * r - 2.25)) - 1)
})
const toothX = computed(() => CX - toothHalf.value)
const toothW = computed(() => toothHalf.value * 2)

/** Язык: эллипс внутри рта. back — горка по центру, остальные — внизу. */
const tongueEl = computed(() => {
  const r = rx.value
  const h = ry.value
  switch (tongue.value) {
    case 'back':
      return { cx: CX, cy: CY + h * 0.15, rx: r * 0.36, ry: h * 0.72 }
    case 'front':
      return { cx: CX, cy: CY + h * 0.62, rx: r * 0.8, ry: h * 0.36 }
    case 'low':
      return { cx: CX, cy: CY + h * 0.52, rx: r * 0.62, ry: h * 0.46 }
    default:
      return null
  }
})
</script>

<template>
  <svg viewBox="0 0 160 120" class="mouth" :class="{ talking: active }" role="img" aria-label="Как открыть рот">
    <!-- Губы -->
    <rect
      v-if="spread"
      :x="CX - rx - 13"
      :y="CY - ry - 12"
      :width="(rx + 13) * 2"
      :height="(ry + 12) * 2"
      :rx="ry + 12"
      fill="#fb7185"
      class="lip"
    />
    <ellipse v-else :cx="CX" :cy="CY" :rx="rx + 14" :ry="ry + 12" fill="#fb7185" class="lip" />

    <!-- Тёмная полость -->
    <rect v-if="spread" :x="CX - rx" :y="CY - ry" :width="rx * 2" :height="ry * 2" :rx="ry" fill="#7f1d1d" class="hole" />
    <ellipse v-else :cx="CX" :cy="CY" :rx="rx" :ry="ry" fill="#7f1d1d" class="hole" />

    <!-- Язык -->
    <ellipse v-if="tongueEl" v-bind="tongueEl" fill="#f87171" class="hole" />
    <ellipse
      v-if="tongue === 'back' && tongueEl"
      :cx="tongueEl.cx"
      :cy="tongueEl.cy - tongueEl.ry * 0.35"
      :rx="tongueEl.rx * 0.5"
      :ry="tongueEl.ry * 0.25"
      fill="#fecaca"
      opacity=".7"
      class="hole"
    />

    <!-- Зубы -->
    <template v-if="showTeeth">
      <rect :x="toothX" :y="CY - ry + 0.5" :width="toothW" :height="toothH" rx="3" fill="#fff" class="hole" />
      <rect :x="toothX" :y="CY + ry - toothH - 0.5" :width="toothW" :height="toothH" rx="3" fill="#fff" class="hole" />
    </template>
  </svg>
</template>

<style scoped>
.lip,
.hole {
  transition:
    x 0.35s ease,
    y 0.35s ease,
    width 0.35s ease,
    height 0.35s ease,
    rx 0.35s ease,
    ry 0.35s ease,
    cx 0.35s ease,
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
  .lip,
  .hole {
    transition: none;
  }
}
</style>
