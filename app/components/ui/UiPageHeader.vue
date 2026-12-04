<template>
  <UiBentoTile as="header" tone="surface" padding="default">
    <h1
      :id="headingId"
      class="m-0 max-w-[34ch] text-[29.7px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px]"
    >
      {{ title }}
      <span v-if="subtitle" class="block font-normal text-ink-soft">{{ subtitle }}</span>
    </h1>
    <slot />
  </UiBentoTile>
</template>

<script setup lang="ts">
import UiBentoTile from '~/components/ui/UiBentoTile.vue'

withDefaults(defineProps<{
  title: string
  subtitle?: string
  headingId?: string
}>(), {
  subtitle: undefined,
  headingId: undefined,
})
</script>
