<template>
  <div class="min-h-dvh bg-canvas text-ink">
    <slot />
  </div>
</template>

<script setup lang="ts">
useHead({
  link: [
    {
      rel: 'preload',
      as: 'font',
      type: 'font/woff2',
      href: '/fonts/inter-core.woff2',
      crossorigin: '',
    },
  ],
})
</script>
