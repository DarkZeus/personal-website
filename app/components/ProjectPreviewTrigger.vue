<template>
  <span
    ref="triggerRef"
    class="preview-trigger relative inline-block"
    @pointerenter="onPointerEnter"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @keydown.escape="closePreview"
  >
    <a
      v-if="href"
      :href="href"
      target="_blank"
      rel="noopener noreferrer"
      class="preview-name focus-ring font-medium text-ink"
    >
      {{ name }}
    </a>
    <span v-else tabindex="0" class="preview-name focus-ring font-medium text-ink">
      {{ name }}
    </span>

    <span
      aria-hidden="true"
      data-print-hide
      class="preview-popover pointer-events-none absolute left-0 z-40 hidden w-[23rem] rounded-[10px] border border-line-strong bg-canvas p-1.5 sm:w-[25rem]"
      :class="[
        placement === 'top'
          ? 'preview-popover--top bottom-full mb-3'
          : 'preview-popover--bottom top-full mt-3',
        isOpen ? 'preview-popover--open' : '',
      ]"
      :style="{ '--preview-x': `${offsetX}px` }"
    >
      <span
        class="block overflow-hidden rounded-[6px] border border-line bg-well"
        :style="{ aspectRatio: `${preview.width} / ${preview.height}` }"
      >
        <picture class="block h-full w-full">
          <source
            type="image/avif"
            :sizes="previewSources.avif.sizes"
            :srcset="previewSources.avif.srcset"
          />
          <source
            type="image/webp"
            :sizes="previewSources.webp.sizes"
            :srcset="previewSources.webp.srcset"
          />
          <img
            :src="previewSources.fallback.src"
            :srcset="previewSources.fallback.srcset"
            :sizes="previewSources.fallback.sizes"
            :alt="preview.alt"
            :width="preview.width"
            :height="preview.height"
            loading="lazy"
            decoding="async"
            fetchpriority="low"
            class="block h-full w-full object-cover"
          />
        </picture>
      </span>
    </span>
  </span>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

import type { WorkPreview } from '~/data/portfolio'

type PreviewFormat = 'avif' | 'webp' | 'jpeg' | 'png'

interface ResponsivePreviewSource {
  src: string
  srcset: string
  sizes?: string
}

const props = defineProps<{
  name: string
  href?: string
  preview: WorkPreview
}>()

const image = useImage()
const triggerRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const placement = ref<'top' | 'bottom'>('top')
const offsetX = ref(0)

function createSource(format: PreviewFormat): ResponsivePreviewSource {
  const result = image.getSizes(props.preview.src, {
    sizes: '400px',
    densities: 'x1 x2',
    modifiers: {
      format,
      quality: 85,
    },
  })

  return {
    src: result.src ?? props.preview.src,
    srcset: result.srcset,
    sizes: result.sizes,
  }
}

const previewSources = computed(() => {
  const fallbackFormat: PreviewFormat = /\.jpe?g$/i.test(props.preview.src) ? 'jpeg' : 'png'
  return {
    avif: createSource('avif'),
    webp: createSource('webp'),
    fallback: createSource(fallbackFormat),
  }
})

function updatePlacement() {
  const el = triggerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  placement.value = rect.top > 260 ? 'top' : 'bottom'
}

function onPointerEnter(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  updatePlacement()
  isOpen.value = true
}

function onPointerMove(event: PointerEvent) {
  if (event.pointerType === 'touch' || !isOpen.value) return
  const el = triggerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const ratio = rect.width > 0 ? (event.clientX - rect.left) / rect.width - 0.5 : 0
  const clamped = Math.max(-0.5, Math.min(0.5, ratio))
  offsetX.value = Math.round(clamped * 16)
}

function onPointerLeave(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  closePreview()
}

function onFocusIn() {
  updatePlacement()
  offsetX.value = 0
  isOpen.value = true
}

function onFocusOut() {
  closePreview()
}

function closePreview() {
  isOpen.value = false
  offsetX.value = 0
}
</script>

<style scoped>
.preview-name {
  text-decoration: underline;
  text-decoration-style: dotted;
  text-decoration-color: oklch(0% 0 0 / 0.28);
  text-underline-offset: 0.24em;
  text-decoration-thickness: 1px;
}

.preview-name:hover,
.preview-name:focus-visible {
  text-decoration-color: var(--color-ink);
}

@media (hover: hover) and (pointer: fine) {
  .preview-popover {
    display: block;
    visibility: hidden;
    opacity: 0;
    box-shadow:
      0 18px 40px -14px oklch(0% 0 0 / 0.16),
      0 2px 8px -2px oklch(0% 0 0 / 0.06);
    will-change: transform, opacity;
  }

  .preview-popover--top {
    transform-origin: bottom left;
    transform: translate3d(var(--preview-x, 0px), 6px, 0) scale(0.96);
  }

  .preview-popover--bottom {
    transform-origin: top left;
    transform: translate3d(var(--preview-x, 0px), -6px, 0) scale(0.96);
  }

  .preview-popover--open {
    visibility: visible;
    opacity: 1;
    transform: translate3d(var(--preview-x, 0px), 0, 0) scale(1);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .preview-name {
    transition: text-decoration-color 150ms ease;
  }

  .preview-popover {
    transition:
      opacity 130ms ease-out,
      transform 160ms ease-out,
      visibility 0ms linear 130ms;
  }

  .preview-popover--open {
    transition:
      opacity 180ms cubic-bezier(0.16, 1, 0.3, 1),
      transform 220ms cubic-bezier(0.16, 1, 0.3, 1),
      visibility 0ms linear 0ms;
  }
}

@media (prefers-reduced-motion: reduce) {
  .preview-popover--top,
  .preview-popover--bottom,
  .preview-popover--open {
    transform: none;
  }

  .preview-popover {
    transition:
      opacity 120ms ease,
      visibility 0ms linear 120ms;
  }

  .preview-popover--open {
    transition:
      opacity 120ms ease,
      visibility 0ms linear 0ms;
  }
}
</style>
