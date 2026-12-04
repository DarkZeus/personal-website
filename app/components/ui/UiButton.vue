<template>
  <component
    :is="componentType"
    :to="resolvedTag === 'NuxtLink' ? to : undefined"
    :href="resolvedTag === 'a' ? href : undefined"
    :target="resolvedTag === 'a' && isExternal ? '_blank' : undefined"
    :rel="resolvedTag === 'a' && isExternal ? 'noopener noreferrer' : undefined"
    :type="resolvedTag === 'button' ? type : undefined"
    :disabled="resolvedTag === 'button' ? disabled : undefined"
    :aria-disabled="resolvedTag !== 'button' && disabled ? 'true' : undefined"
    :class="[
      'group inline-flex min-h-[40px] items-center justify-center rounded-full font-normal transition-[opacity,background-color,color,transform] duration-150 ease-out motion-reduce:transition-none',
      static ? '' : 'active:scale-[0.96] motion-reduce:active:scale-100',
      disabled ? 'pointer-events-none opacity-50' : '',
      sizeClasses,
      variantClasses,
    ]"
    v-bind="$attrs"
  >
    <span class="inline-flex items-center gap-2.5 whitespace-nowrap">
      <span
        v-if="hasLeadingBadge"
        class="grid h-6 w-6 place-items-center rounded-full transition-colors duration-150 group-hover:bg-surface group-hover:text-ink"
        aria-hidden="true"
      >
        <slot name="leading-badge" />
      </span>
      <slot />
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { NuxtLink } from '#components'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'ghost' | 'glass' | 'dark'
  size?: 'md' | 'sm'
  mono?: boolean
  as?: 'button' | 'a' | 'NuxtLink'
  to?: string
  href?: string
  external?: boolean
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  static?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  mono: false,
  as: undefined,
  to: undefined,
  href: undefined,
  external: undefined,
  type: 'button',
  disabled: false,
  static: false,
})

const slots = useSlots()
const hasLeadingBadge = computed(() => Boolean(slots['leading-badge']))

const resolvedTag = computed<'NuxtLink' | 'a' | 'button'>(() => {
  if (props.as) return props.as
  if (props.to) return 'NuxtLink'
  if (props.href) return 'a'
  return 'button'
})

const componentType = computed(() => {
  if (resolvedTag.value === 'NuxtLink') return NuxtLink
  return resolvedTag.value
})

const isExternal = computed(() => {
  if (typeof props.external === 'boolean') return props.external
  return typeof props.href === 'string' && /^https?:\/\//.test(props.href)
})

const sizeClasses = computed(() => {
  if (props.mono) {
    if (props.size === 'sm') {
      return hasLeadingBadge.value
        ? 'font-mono pl-3 pr-3.5 py-2 text-[12px] leading-[1.25] tracking-[0.02em]'
        : 'font-mono px-3.5 py-2 text-[12px] leading-[1.25] tracking-[0.02em]'
    }
    return hasLeadingBadge.value
      ? 'font-mono pl-3.5 pr-4 py-2 text-[12px] leading-[1.25] tracking-[0.02em]'
      : 'font-mono px-4 py-2 text-[12px] leading-[1.25] tracking-[0.02em]'
  }

  if (props.size === 'sm') {
    return hasLeadingBadge.value
      ? 'pl-3 pr-4 py-2 text-[14px] leading-[1.25] tracking-[-0.01em]'
      : 'px-4 py-2 text-[14px] leading-[1.25] tracking-[-0.01em]'
  }

  return hasLeadingBadge.value
    ? 'pl-3.5 pr-5 py-2.5 text-[15px] leading-[1.25] tracking-[-0.01em]'
    : 'px-5 py-2.5 text-[15px] leading-[1.25] tracking-[-0.01em]'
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
      return 'taste-focus-dark bg-dark-surface text-ink-dark/90 shadow-[inset_0_0_0_1px_var(--color-dark-line)] hover:bg-dark-surface-hover hover:text-ink-dark'
    default:
      return ''
  }
})
</script>
