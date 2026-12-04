<template>
  <!-- Quiet live typography comfort controls (Text size + Focus mode) -->
  <div class="flex items-center gap-1.5" role="group" aria-label="Reading comfort controls">
    <div class="inline-flex items-center rounded-full border border-line bg-paper/85 p-0.5">
      <button
        v-for="size in textSizes"
        :key="size.id"
        type="button"
        class="reading-pill-btn taste-focus inline-flex h-[30px] items-center justify-center rounded-full px-2.5 taste-mono text-[11.5px] active:scale-[0.96]"
        :class="textSize === size.id ? 'bg-pill text-ink' : 'text-ink-soft'"
        :aria-pressed="textSize === size.id"
        :aria-label="size.ariaLabel"
        @click="textSize = size.id"
      >
        {{ size.label }}
      </button>
    </div>

    <button
      type="button"
      class="reading-pill-btn taste-focus inline-flex h-[34px] items-center gap-1.5 rounded-full border px-3 taste-mono text-[11.5px] active:scale-[0.96]"
      :class="focusMode ? 'border-transparent bg-accent text-white' : 'border-line bg-paper/85 text-ink-soft'"
      :aria-pressed="focusMode"
      :title="focusMode ? 'Exit focus mode (Esc)' : 'Dim navigation and sidebars while reading'"
      @click="focusMode = !focusMode"
    >
      <EyeIcon class="h-3.5 w-3.5" aria-hidden="true" />
      <span>{{ focusMode ? 'Focus on' : 'Focus' }}</span>
    </button>
  </div>

  <!-- Slim floating chapter & progress pill (appears below sticky navbar on scroll with zero layout gap at rest) -->
  <div
    class="reading-pill-sticky pointer-events-none fixed inset-x-0 top-[72px] z-30 flex justify-center px-3"
    :class="{ 'is-shown': visible }"
    :aria-hidden="!visible"
  >
    <div
      class="flex w-full max-w-[46rem] items-center justify-between gap-3 rounded-full border border-line bg-paper/92 px-3.5 py-2 shadow-[0_8px_24px_oklch(25.10%_0.0378_259.97/0.08)] backdrop-blur-md"
      :class="visible ? 'pointer-events-auto' : 'pointer-events-none'"
    >
      <div class="flex min-w-0 items-center gap-2.5">
        <svg class="h-5 w-5 shrink-0 -rotate-90" viewBox="0 0 24 24" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="oklch(25.10% 0.0378 259.97 / 0.14)"
            stroke-width="2"
          />
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="var(--color-accent)"
            stroke-width="2"
            stroke-linecap="round"
            :stroke-dasharray="ringCircumference"
            :stroke-dashoffset="ringDashOffset"
          />
        </svg>
        <span class="truncate text-[12.5px] font-medium text-ink">
          {{ chapterTitle }}
        </span>
      </div>

      <div class="flex shrink-0 items-center gap-1.5">
        <div class="hidden items-center rounded-full border border-line bg-ground/70 p-0.5 md:inline-flex">
          <button
            v-for="size in textSizes"
            :key="`sticky-${size.id}`"
            type="button"
            :tabindex="visible ? 0 : -1"
            class="reading-pill-btn taste-focus inline-flex h-[24px] items-center justify-center rounded-full px-2 taste-mono text-[10.5px] active:scale-[0.95]"
            :class="textSize === size.id ? 'bg-pill text-ink' : 'text-ink-soft'"
            :aria-pressed="textSize === size.id"
            :aria-label="size.ariaLabel"
            @click="textSize = size.id"
          >
            {{ size.label }}
          </button>
        </div>

        <button
          type="button"
          :tabindex="visible ? 0 : -1"
          class="reading-pill-btn taste-focus inline-flex h-7 items-center gap-1 rounded-full border px-2.5 taste-mono text-[11px] active:scale-[0.95]"
          :class="focusMode ? 'border-transparent bg-accent text-white' : 'border-line bg-ground/70 text-ink-soft'"
          :aria-pressed="focusMode"
          :aria-label="focusMode ? 'Exit focus mode' : 'Enter focus mode'"
          :title="focusMode ? 'Exit focus mode (Esc)' : 'Dim navigation and sidebars while reading'"
          @click="focusMode = !focusMode"
        >
          <EyeIcon class="h-3.5 w-3.5" aria-hidden="true" />
          <span class="hidden sm:inline">{{ focusMode ? 'Focus on' : 'Focus' }}</span>
        </button>

        <button
          type="button"
          :tabindex="visible ? 0 : -1"
          class="reading-pill-btn taste-focus inline-flex h-7 items-center gap-1 rounded-full border border-line bg-ground/70 px-2.5 taste-mono text-[11px] text-ink-soft active:scale-[0.95]"
          aria-label="Scroll to top"
          @click="emit('scrollTop')"
        >
          <ArrowUpIcon class="h-3.5 w-3.5" aria-hidden="true" />
          <span class="hidden sm:inline">Top</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpIcon, EyeIcon } from '@heroicons/vue/24/outline'

export type BlogTextSize = 'sm' | 'md' | 'lg'

const textSizes = [
  { id: 'sm', label: 'A-', ariaLabel: 'Compact reading size' },
  { id: 'md', label: 'A', ariaLabel: 'Default reading size' },
  { id: 'lg', label: 'A+', ariaLabel: 'Large reading size' },
] as const

const props = defineProps<{
  visible: boolean
  progress: number
  chapterTitle: string
}>()

const emit = defineEmits<{
  scrollTop: []
}>()

const textSize = defineModel<BlogTextSize>('textSize', { required: true })
const focusMode = defineModel<boolean>('focusMode', { required: true })

const ringCircumference = 2 * Math.PI * 9
const ringDashOffset = computed(() => ringCircumference * (1 - props.progress))
</script>

<style scoped>
.reading-pill-btn {
  transition:
    background-color 150ms ease-out,
    border-color 150ms ease-out,
    color 150ms ease-out,
    transform 150ms var(--ease-snappy);
}

.reading-pill-sticky {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
  transition:
    opacity 190ms ease-out,
    transform 220ms var(--ease-snappy);
}

.reading-pill-sticky.is-shown {
  opacity: 1;
  transform: translateY(0) scale(1);
}

@media (hover: hover) and (pointer: fine) {
  .reading-pill-btn:hover:not(.bg-accent) {
    color: var(--color-ink);
  }
}

@media (prefers-reduced-motion: reduce) {
  .reading-pill-btn,
  .reading-pill-sticky {
    transition: none !important;
  }
}
</style>
