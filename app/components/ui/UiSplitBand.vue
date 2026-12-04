<template>
  <UiBentoTile
    :as="as"
    :tone="tone"
    :padding="padding"
    :aria-labelledby="headingId"
  >
    <div class="grid w-full gap-10 lg:grid-cols-12 lg:gap-14">
      <div :class="asideSpanClass">
        <h2
          v-if="heading"
          :id="headingId"
          :class="[
            'm-0 text-[24px] font-normal leading-[1.2] tracking-[-0.02em]',
            tone === 'dark' ? 'text-ink-dark' : 'text-ink',
          ]"
        >
          {{ heading }}
        </h2>
        <p
          v-if="subtitle"
          :class="[
            'mt-2 m-0 text-[14.5px] leading-[1.55]',
            tone === 'dark' ? 'text-dark-muted' : 'text-ink-soft',
          ]"
        >
          {{ subtitle }}
        </p>
        <slot name="aside" />
      </div>

      <div :class="contentSpanClass">
        <slot />
      </div>
    </div>
  </UiBentoTile>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import UiBentoTile from '~/components/ui/UiBentoTile.vue'

const props = withDefaults(defineProps<{
  as?: 'section' | 'div'
  tone?: 'surface' | 'paper' | 'dark'
  padding?: 'default' | 'editorial'
  ratio?: '4-8' | '5-7'
  heading?: string
  subtitle?: string
  headingId?: string
}>(), {
  as: 'section',
  tone: 'paper',
  padding: 'editorial',
  ratio: '4-8',
  heading: undefined,
  subtitle: undefined,
  headingId: undefined,
})

const asideSpanClass = computed(() => (props.ratio === '5-7' ? 'lg:col-span-5' : 'lg:col-span-4'))
const contentSpanClass = computed(() => (props.ratio === '5-7' ? 'lg:col-span-7' : 'lg:col-span-8'))
</script>
