<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href"
    :target="href && isExternal ? '_blank' : undefined"
    :rel="href && isExternal ? 'noopener noreferrer' : undefined"
    :aria-label="href ? ariaLabel : undefined"
    :class="[
      'taste-image-frame block bg-surface',
      href ? 'taste-focus' : '',
    ]"
    v-bind="$attrs"
  >
    <picture v-if="darkSrc" class="block">
      <source media="(prefers-color-scheme: dark)" :srcset="darkSrc" />
      <img
        :src="src"
        :alt="alt"
        :class="resolvedImgClass"
        loading="lazy"
        decoding="async"
      />
    </picture>
    <img
      v-else
      :src="src"
      :alt="alt"
      :class="resolvedImgClass"
      loading="lazy"
      decoding="async"
    />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  src: string
  darkSrc?: string
  alt: string
  href?: string
  external?: boolean
  ariaLabel?: string
  imgClass?: string
  zoomOnGroupHover?: boolean
}>(), {
  darkSrc: undefined,
  href: undefined,
  external: undefined,
  ariaLabel: undefined,
  imgClass: 'h-[15rem] w-full object-cover sm:h-[19rem]',
  zoomOnGroupHover: true,
})

const isExternal = computed(() => {
  if (typeof props.external === 'boolean') return props.external
  return typeof props.href === 'string' && /^https?:\/\//.test(props.href)
})

const resolvedImgClass = computed(() => [
  props.imgClass,
  props.zoomOnGroupHover
    ? 'transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transition-none'
    : '',
])
</script>
