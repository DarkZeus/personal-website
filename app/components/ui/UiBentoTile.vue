<template>
  <component :is="as" :class="[toneClasses, paddingClasses]" v-bind="$attrs">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  as?: 'section' | 'div' | 'article' | 'header'
  tone?: 'surface' | 'paper' | 'dark' | 'mesh'
  padding?: 'none' | 'media' | 'compact' | 'default' | 'editorial'
}>(), {
  as: 'section',
  tone: 'surface',
  padding: 'default',
})

const toneClasses = computed(() => {
  switch (props.tone) {
    case 'paper':
      return 'bento-tile-paper'
    case 'dark':
      return 'bento-tile-dark'
    case 'mesh':
      return 'bento-mesh'
    case 'surface':
    default:
      return 'bento-tile'
  }
})

const paddingClasses = computed(() => {
  switch (props.padding) {
    case 'none':
      return ''
    case 'media':
      return 'p-3 sm:p-3.5'
    case 'compact':
      return 'p-5 sm:p-8 lg:p-10'
    case 'editorial':
      return 'px-7 py-10 sm:px-12 sm:py-14 lg:px-16'
    case 'default':
    default:
      return 'p-7 sm:p-10 lg:p-12'
  }
})
</script>
