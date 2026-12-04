<template>
  <figure class="my-8" data-lightbox-group :data-lightbox-caption="caption ?? undefined">
    <div
      data-lightbox-trigger
      role="button"
      tabindex="0"
      :aria-label="`Inspect image: ${alt}`"
      class="focus-ring relative cursor-zoom-in overflow-hidden rounded-lg border border-line bg-well transition-colors duration-150 hover:border-line-strong"
      :style="frameStyle"
    >
      <picture class="block h-full w-full" :aria-hidden="specimen === 'dark' ? 'true' : undefined">
        <source
          type="image/avif"
          :sizes="lightSources.avif.sizes"
          :srcset="lightSources.avif.srcset"
        />
        <source
          type="image/webp"
          :sizes="lightSources.webp.sizes"
          :srcset="lightSources.webp.srcset"
        />
        <img
          :src="lightSources.png.src"
          :srcset="lightSources.png.srcset"
          :sizes="lightSources.png.sizes"
          :data-lightbox-src="resolvedLight"
          :alt="alt"
          :width="width"
          :height="height"
          loading="lazy"
          decoding="async"
          class="m-0 block h-full w-full rounded-none border-0 object-cover"
        />
      </picture>

      <picture
        v-if="darkSources"
        class="absolute inset-0 block h-full w-full transition-opacity duration-200 ease-out motion-reduce:transition-none"
        :class="specimen === 'dark' ? 'opacity-100' : 'pointer-events-none opacity-0'"
        :aria-hidden="specimen !== 'dark' ? 'true' : undefined"
      >
        <source
          type="image/avif"
          :sizes="darkSources.avif.sizes"
          :srcset="darkSources.avif.srcset"
        />
        <source
          type="image/webp"
          :sizes="darkSources.webp.sizes"
          :srcset="darkSources.webp.srcset"
        />
        <img
          :src="darkSources.png.src"
          :srcset="darkSources.png.srcset"
          :sizes="darkSources.png.sizes"
          :data-lightbox-src="resolvedDark"
          :alt="specimen === 'dark' ? `${alt} (dark interface)` : ''"
          :width="width"
          :height="height"
          loading="lazy"
          decoding="async"
          class="m-0 block h-full w-full rounded-none border-0 object-cover"
        />
      </picture>
    </div>

    <figcaption
      v-if="caption || darkSources"
      class="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-left text-sm text-ink-meta"
    >
      <span v-if="caption" class="leading-relaxed">
        {{ caption }}
      </span>

      <div
        v-if="darkSources"
        data-print-hide
        role="group"
        aria-label="Interface theme preview"
        class="ml-auto inline-flex items-baseline gap-2 text-sm"
      >
        <button
          type="button"
          :aria-pressed="specimen === 'light'"
          class="focus-ring cursor-pointer rounded-[2px] transition-colors duration-150"
          :class="specimen === 'light' ? 'font-medium text-ink' : 'text-ink-meta hover:text-ink'"
          @click="specimen = 'light'"
        >
          Light
        </button>
        <span class="text-ink-quiet" aria-hidden="true">/</span>
        <button
          type="button"
          :aria-pressed="specimen === 'dark'"
          class="focus-ring cursor-pointer rounded-[2px] transition-colors duration-150"
          :class="specimen === 'dark' ? 'font-medium text-ink' : 'text-ink-meta hover:text-ink'"
          @click="specimen = 'dark'"
        >
          Dark
        </button>
      </div>
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

type ImageFormat = 'avif' | 'webp' | 'png'

interface ResponsiveSource {
  src: string
  srcset: string
  sizes?: string
}

const props = withDefaults(
  defineProps<{
    light?: string
    dark?: string
    lightSrc?: string
    darkSrc?: string
    alt: string
    caption?: string
    width?: number | string
    height?: number | string
    sizes?: string
    quality?: number | string
  }>(),
  {
    sizes: 'xs:100vw sm:92vw md:704px',
    quality: 90,
  },
)

const specimen = ref<'light' | 'dark'>('light')
const image = useImage()

const resolvedLight = computed(() => props.lightSrc ?? props.light ?? '')
const resolvedDark = computed(() => props.darkSrc ?? props.dark)

const frameStyle = computed(() =>
  props.width && props.height ? { aspectRatio: `${props.width} / ${props.height}` } : undefined,
)

function createSource(src: string, format: ImageFormat): ResponsiveSource {
  const result = image.getSizes(src, {
    sizes: props.sizes,
    densities: 'x1 x2',
    modifiers: {
      format,
      ...(format === 'png' ? {} : { quality: props.quality }),
    },
  })

  return {
    src: result.src ?? src,
    srcset: result.srcset,
    sizes: result.sizes,
  }
}

function createSources(src: string): Record<ImageFormat, ResponsiveSource> {
  return {
    avif: createSource(src, 'avif'),
    webp: createSource(src, 'webp'),
    png: createSource(src, 'png'),
  }
}

const lightSources = computed(() => createSources(resolvedLight.value))
const darkSources = computed(() => (resolvedDark.value ? createSources(resolvedDark.value) : null))
</script>
