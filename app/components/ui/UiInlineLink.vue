<template>
  <component
    :is="componentType"
    :to="resolvedTag === 'NuxtLink' ? to : undefined"
    :href="resolvedTag === 'a' ? href : undefined"
    :target="resolvedTag === 'a' && isExternal ? '_blank' : undefined"
    :rel="resolvedTag === 'a' && isExternal ? 'noopener noreferrer' : undefined"
    :class="[
      'group inline-flex min-h-[40px] items-center gap-1.5 font-mono text-[13px] transition-colors duration-150 hover:underline hover:underline-offset-4',
      tone === 'dark'
        ? 'taste-focus-dark text-dark-muted hover:text-ink-dark'
        : 'taste-focus text-ink-soft hover:text-ink',
    ]"
    v-bind="$attrs"
  >
    <span><slot /></span>
    <ArrowUpRightIcon
      v-if="isExternal"
      class="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      aria-hidden="true"
    />
    <ArrowRightIcon
      v-else
      class="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
      aria-hidden="true"
    />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/vue/24/outline'
import { NuxtLink } from '#components'

const props = withDefaults(defineProps<{
  to?: string
  href?: string
  external?: boolean
  tone?: 'light' | 'dark'
}>(), {
  to: undefined,
  href: undefined,
  external: undefined,
  tone: 'light',
})

const resolvedTag = computed<'NuxtLink' | 'a'>(() => (props.to ? 'NuxtLink' : 'a'))
const componentType = computed(() => (resolvedTag.value === 'NuxtLink' ? NuxtLink : 'a'))

const isExternal = computed(() => {
  if (typeof props.external === 'boolean') return props.external
  return typeof props.href === 'string' && /^https?:\/\//.test(props.href)
})
</script>
