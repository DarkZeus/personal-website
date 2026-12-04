<template>
  <NuxtLink v-if="to" :to="to" class="monolith-link focus-ring" :class="toneClass">
    <slot />
  </NuxtLink>
  <a
    v-else
    :href="href"
    :download="download ? '' : undefined"
    :target="opensNewTab ? '_blank' : undefined"
    :rel="opensNewTab ? 'noopener noreferrer' : undefined"
    class="monolith-link focus-ring"
    :class="toneClass"
  >
    <template v-if="external">
      <span><slot /></span>
      <span class="ml-0.5 text-ink-quiet" aria-hidden="true">↗</span>
    </template>
    <slot v-else />
  </a>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  to?: string
  href?: string
  external?: boolean
  newTab?: boolean
  download?: boolean
  muted?: boolean
}>()

const opensNewTab = computed(() => Boolean(props.external || props.newTab))
const toneClass = computed(() => (props.muted ? 'text-ink-meta hover:text-ink' : 'text-ink'))
</script>
