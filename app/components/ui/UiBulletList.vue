<template>
  <ul class="m-0 list-none space-y-3 p-0">
    <li
      v-for="item in items"
      :key="item"
      :class="[
        'relative pl-5 text-[14.5px] leading-[1.58]',
        tone === 'dark' ? 'text-dark-muted' : 'text-ink-soft',
      ]"
    >
      <span
        :class="[
          'absolute left-0 top-[0.62em] h-1.5 w-1.5 rounded-full',
          tone === 'dark' ? 'bg-accent-bright' : 'bg-accent',
        ]"
        aria-hidden="true"
      />
      {{ item }}
    </li>
  </ul>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  items: readonly string[]
  tone?: 'light' | 'dark'
}>(), {
  tone: 'dark',
})
</script>
