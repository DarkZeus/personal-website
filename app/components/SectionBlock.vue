<template>
  <section
    :id="id"
    :aria-labelledby="resolvedHeadingId"
    :data-print-hide="printHide ? '' : undefined"
    class="scroll-mt-10"
  >
    <h2
      :id="resolvedHeadingId"
      class="mb-7 text-[1.125rem] leading-[1.3] font-medium tracking-[-0.015em] text-ink"
    >
      {{ title }}
    </h2>

    <slot />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  id?: string
  title: string
  headingId?: string
  printHide?: boolean
}>()

const resolvedHeadingId = computed(() => {
  return props.headingId ?? (props.id ? `${props.id}-heading` : undefined)
})
</script>
