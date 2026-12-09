<script setup lang="ts">
/** Мяч: три цветных сегмента. Холст 120×90, без текста. */
</script>

<template>
  <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g stroke="#4f4a63" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="60" cy="48" r="34" fill="#fff" />
      <path d="M60 48 L60 14 A34 34 0 0 1 89.4 31Z" fill="#f87171" stroke-width="2.5" />
      <path d="M60 48 L89.4 65 A34 34 0 0 1 60 82Z" fill="#38bdf8" stroke-width="2.5" />
      <path d="M60 48 L30.6 65 A34 34 0 0 1 30.6 31Z" fill="#fde047" stroke-width="2.5" />
      <circle cx="60" cy="48" r="34" fill="none" />
      <path d="M40 24 Q46 18 54 16" fill="none" stroke="#fff" stroke-width="3.5" opacity=".7" />
    </g>
  </svg>
</template>
