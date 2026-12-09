<script setup lang="ts">
/** Дом с этажами. Холст 120×90, без текста. */
</script>

<template>
  <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g stroke="#4f4a63" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <rect x="26" y="14" width="68" height="68" fill="#fda4af" />
      <path d="M20 16 L60 2 L100 16Z" fill="#ef4444" />
      <g fill="#bae6fd" stroke-width="2.5">
        <rect x="34" y="22" width="14" height="12" rx="2" /><rect x="53" y="22" width="14" height="12" rx="2" /><rect x="72" y="22" width="14" height="12" rx="2" />
        <rect x="34" y="42" width="14" height="12" rx="2" /><rect x="53" y="42" width="14" height="12" rx="2" /><rect x="72" y="42" width="14" height="12" rx="2" />
        <rect x="34" y="62" width="14" height="12" rx="2" /><rect x="72" y="62" width="14" height="12" rx="2" />
      </g>
      <rect x="53" y="62" width="14" height="20" rx="3" fill="#b45309" stroke-width="2.5" />
      <path d="M26 38 H94 M26 58 H94" stroke-width="2" fill="none" opacity=".5" />
    </g>
  </svg>
</template>
