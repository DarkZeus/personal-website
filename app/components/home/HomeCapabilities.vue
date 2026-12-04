<template>
  <UiBentoTile
    as="section"
    tone="dark"
    padding="default"
    aria-labelledby="capabilities-heading"
    class="lg:p-14"
  >
    <div class="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div class="lg:col-span-6">
        <h2
          id="capabilities-heading"
          class="m-0 max-w-[18ch] text-[27.5px] font-normal leading-[1.15] tracking-[-0.02em] text-ink-dark"
        >
          Frontend craft backed by systems judgment
        </h2>

        <div ref="containerRef" class="relative mt-7 space-y-2 pl-4">
          <span
            class="pointer-events-none absolute bottom-2 left-0 top-2 w-px bg-dark-line"
            aria-hidden="true"
          />
          <span
            class="cap-rail pointer-events-none absolute left-[-0.5px] top-0 w-[2px] rounded-full bg-accent-mid"
            :class="{ 'is-ready': railReady }"
            aria-hidden="true"
            :style="railStyle"
          />

          <div
            v-for="(capability, index) in capabilities"
            :key="capability.title"
            :ref="bindCapRowRef(index)"
          >
            <button
              type="button"
              class="taste-focus-dark flex min-h-[40px] w-full items-center gap-2.5 py-1.5 text-left text-[17px] font-normal leading-[1.32] tracking-[-0.01em] transition-colors duration-150"
              :class="activeCapability === index ? 'text-ink-dark' : 'text-dark-muted hover:text-ink-dark/80'"
              :aria-expanded="activeCapability === index"
              @click="activeCapability = index"
            >
              <ChevronRightIcon
                class="h-4 w-4 shrink-0 text-dark-muted transition-transform duration-150 ease-out motion-reduce:transition-none"
                :class="activeCapability === index ? 'rotate-90 text-ink-dark' : ''"
                aria-hidden="true"
              />
              <span>{{ capability.title }}</span>
            </button>

            <p
              v-if="activeCapability === index"
              class="ml-6.5 mt-1 mb-2 m-0 max-w-[44ch] text-[14px] leading-[1.58] tracking-[-0.005em] text-dark-muted"
            >
              {{ capability.description }}
            </p>
          </div>
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-2.5">
          <UiButton to="/about" variant="dark">
            Experience &amp; stack
            <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
          </UiButton>
        </div>
      </div>

      <!-- Right dark evidence pane -->
      <div class="lg:col-span-6">
        <div class="rounded-[14px] border border-dark-line bg-dark-panel p-5 sm:p-6">
          <div class="flex items-center justify-between border-b border-dark-line pb-3.5 font-mono text-[12px] text-dark-muted">
            <span class="text-ink-dark">{{ currentCapability.title }}</span>
            <span>{{ currentCapability.tag }}</span>
          </div>

          <dl class="mt-3 m-0 divide-y divide-dark-line-subtle">
            <div
              v-for="metric in currentCapability.metrics"
              :key="metric.label"
              class="flex items-baseline justify-between gap-4 py-3.5 last:pb-0"
            >
              <dt class="font-mono text-[12px] text-dark-muted">{{ metric.label }}</dt>
              <dd class="m-0 tabular-nums text-right text-[14px] font-normal tracking-[-0.01em] text-ink-dark">
                {{ metric.value }}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </UiBentoTile>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { ArrowRightIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import { capabilities } from '~/data/home'

const activeCapability = ref(0)
const currentCapability = computed(() => capabilities[activeCapability.value] ?? capabilities[0]!)

const {
  containerRef,
  style: railStyle,
  ready: railReady,
  setItemRef,
} = useGlidingIndicator({
  activeIndex: activeCapability,
  inset: 6,
  minHeight: 28,
  observeWindowResize: true,
})

function bindCapRowRef(index: number) {
  return (el: Element | ComponentPublicInstance | null) => {
    setItemRef(el, index)
  }
}
</script>

<style scoped>
.cap-rail.is-ready {
  transition:
    transform 240ms var(--ease-snappy),
    height 240ms var(--ease-snappy),
    opacity 160ms ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .cap-rail.is-ready {
    transition: none;
  }
}
</style>
