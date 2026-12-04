<template>
  <component
    :is="as"
    class="sm:grid sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-6"
    :class="breakInsideAvoid ? 'break-inside-avoid' : undefined"
  >
    <div class="text-sm leading-[1.5] text-ink-meta tabular-nums">
      <slot name="datum">
        {{ datum }}
      </slot>
    </div>

    <div class="min-w-0 sm:mt-0" :class="contentClass">
      <slot />
    </div>
  </component>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    as?: 'li' | 'div'
    datum?: string
    breakInsideAvoid?: boolean
    contentClass?: string
  }>(),
  {
    as: 'li',
    breakInsideAvoid: false,
    contentClass: 'mt-1',
  },
)
</script>
