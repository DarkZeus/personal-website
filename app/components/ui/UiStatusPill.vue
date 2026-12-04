<template>
  <component
    :is="to ? NuxtLink : 'span'"
    :to="to"
    :class="[
      'inline-flex items-center gap-1.5 rounded-full font-mono',
      to ? (tone === 'dark' ? 'taste-focus-dark transition-opacity duration-150 hover:opacity-85' : 'taste-focus transition-opacity duration-150 hover:opacity-85') : '',
      tabular ? 'tabular-nums' : '',
      sizeClasses,
      toneClasses,
    ]"
    v-bind="$attrs"
  >
    <span
      v-if="dot !== false"
      class="h-1.5 w-1.5 shrink-0 rounded-full"
      :class="dotClasses"
      aria-hidden="true"
    />
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'

const props = withDefaults(defineProps<{
  tone?: 'surface' | 'paper' | 'glass' | 'dark'
  dot?: 'accent' | 'muted' | false
  to?: string
  size?: 'sm' | 'md'
  tabular?: boolean
}>(), {
  tone: 'surface',
  dot: false,
  to: undefined,
  size: 'sm',
  tabular: false,
})

const sizeClasses = computed(() => {
  if (props.size === 'md') {
    return 'gap-2 px-3.5 py-1.5 text-[12px]'
  }
  return 'px-2.5 py-0.5 text-[11.5px]'
})

const toneClasses = computed(() => {
  switch (props.tone) {
    case 'glass':
      return 'glass-pill text-ink'
    case 'paper':
      return 'border border-line bg-paper text-ink'
    case 'dark':
      return 'border border-dark-line bg-dark-surface text-ink-dark'
    case 'surface':
    default:
      return 'border border-line bg-surface text-ink'
  }
})

const dotClasses = computed(() => {
  if (props.dot === 'muted') {
    return props.tone === 'dark' ? 'bg-dark-muted/60' : 'bg-ink-soft/45'
  }
  return props.tone === 'dark' ? 'bg-accent-bright' : 'bg-accent'
})
</script>
