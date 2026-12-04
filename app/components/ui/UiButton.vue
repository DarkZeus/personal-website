<template>
  <component
    :is="componentType"
    :to="as === 'NuxtLink' ? to : undefined"
    :href="as === 'a' ? href : undefined"
    :type="as === 'button' ? type : undefined"
    :class="[
      'group inline-flex min-h-[40px] items-center justify-center rounded-full px-5 py-2.5 text-[15px] font-normal leading-[1.25] tracking-[-0.01em] transition-[opacity,background-color,color,transform] duration-150 ease-out motion-reduce:transition-none',
      static ? '' : 'active:scale-[0.96] motion-reduce:active:scale-100',
      variantClasses
    ]"
    v-bind="$attrs"
  >
    <span class="inline-flex items-center gap-2.5 whitespace-nowrap">
      <slot />
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'ghost' | 'glass' | 'dark'
  as?: 'button' | 'a' | 'NuxtLink'
  to?: string
  href?: string
  type?: string
  static?: boolean
}>(), {
  variant: 'primary',
  as: 'button',
  to: '',
  href: '',
  type: 'button',
  static: false,
})

const componentType = computed(() => {
  if (props.as === 'NuxtLink') return NuxtLink
  return props.as
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'taste-focus bg-accent text-white hover:bg-accent-hover'
    case 'ghost':
      return 'taste-focus bg-pill text-ink-muted hover:bg-pill-hover hover:text-ink'
    case 'glass':
      return 'taste-focus glass-pill text-ink hover:opacity-90'
    case 'dark':
      return 'taste-focus-dark bg-dark-surface text-ink-dark/90 shadow-[inset_0_0_0_1px_var(--taste-dark-line)] hover:bg-dark-surface-hover hover:text-ink-dark'
    default:
      return ''
  }
})
</script>
