<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <!-- Row 1: Split Hero Bento (Iridescent Mesh + Perspective Drum) -->
    <section aria-labelledby="home-heading" class="grid gap-2 sm:gap-3 lg:grid-cols-12">
      <!-- Left iridescent hero tile with pointer-tracked specular light -->
      <div
        ref="heroTileRef"
        class="bento-mesh relative flex min-h-[26rem] flex-col justify-between rounded-[22px] p-7 sm:min-h-[34rem] sm:rounded-[25px] sm:p-10 lg:col-span-7 lg:min-h-[min(calc(100svh-5.75rem),51rem)] lg:p-12"
        @pointermove="onHeroPointerMove"
        @pointerleave="onHeroPointerLeave"
      >
        <span
          class="hero-specular pointer-events-none absolute -left-48 -top-48 h-96 w-96 rounded-full"
          aria-hidden="true"
          :style="heroSpecularStyle"
        ></span>
        <div class="relative z-10 flex items-center justify-between gap-4">
          <NuxtLink
            to="/contact"
            class="taste-focus glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 taste-mono text-[12px] text-ink transition-opacity duration-150 hover:opacity-85"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true"></span>
            Available for work
          </NuxtLink>
          <span class="taste-mono text-[12px] text-ink/65">React · Vue · TypeScript</span>
        </div>

        <div class="relative z-10 my-10 max-w-[34rem]">
          <h1 id="home-heading" class="m-0 text-[clamp(2rem,3.1vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-ink">
            Serhii Resnianskyi.
            <span class="block font-normal text-ink/62">Software engineer building fast web products.</span>
          </h1>
          <p class="mt-5 max-w-[44ch] text-[15px] leading-[1.55] tracking-[-0.005em] text-ink/72">
            {{ experienceYears }} shipping production interfaces, frontend architecture, and performance work in React, Vue, and TypeScript.
          </p>
        </div>

        <div class="relative z-10 flex flex-wrap items-center gap-2.5">
          <UiButton as="NuxtLink" to="/contact" variant="primary" class="!pl-3.5">
            <span class="grid h-6 w-6 place-items-center rounded-full transition-colors duration-150 group-hover:bg-surface group-hover:text-ink">
              <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            Get in touch
          </UiButton>
          <UiButton as="NuxtLink" to="/about" variant="glass">About me</UiButton>
        </div>
      </div>

      <!-- Right pure-white perspective drum tile -->
      <div class="bento-tile-paper relative flex min-h-[24rem] flex-col justify-between p-7 sm:min-h-[30rem] sm:p-10 lg:col-span-5 lg:min-h-[min(calc(100svh-5.75rem),51rem)] lg:p-12">
        <div class="flex min-h-[32px] flex-wrap items-center justify-between gap-3">
          <span class="taste-mono taste-tabular text-[12px] text-ink-soft">Chernihiv, Ukraine · {{ experienceYears }}</span>
          <span
            v-if="kyivTime"
            class="inline-flex min-h-[28px] items-center gap-1.5 rounded-full border taste-hairline bg-surface px-2.5 py-0.5 taste-mono taste-tabular text-[11.5px] text-ink"
            :title="isKyivDaytime ? 'Local daytime in Europe/Kyiv' : 'Local evening in Europe/Kyiv'"
          >
            <span
              class="h-1.5 w-1.5 rounded-full"
              :class="isKyivDaytime ? 'bg-accent' : 'bg-ink-soft/45'"
              aria-hidden="true"
            ></span>
            <span>Kyiv · {{ kyivTime }}</span>
          </span>
        </div>

        <div class="my-8">
          <p class="m-0 text-[clamp(1.65rem,2.3vw,2.05rem)] font-medium leading-[1.16] tracking-[-0.02em] text-ink">
            I design &amp; engineer
          </p>
          <div class="drum-stage relative mt-1 h-[10.5rem] overflow-hidden" aria-live="off">
            <div
              v-for="(phrase, index) in drumPhrases"
              :key="phrase"
              class="drum-item absolute left-0 top-0 text-[clamp(1.65rem,2.3vw,2.05rem)] font-medium leading-[1.16] tracking-[-0.02em]"
              :style="getDrumStyle(index)"
            >
              {{ phrase }}
            </div>
          </div>

          <!-- Indexed drum scrubber ticks with synchronized 2200ms cadence fill -->
          <div class="mt-3 flex items-center gap-1.5" role="tablist" aria-label="Select focus phrase">
            <button
              v-for="(phrase, idx) in drumPhrases"
              :key="phrase"
              type="button"
              role="tab"
              :aria-selected="activeDrum === idx"
              :aria-label="`Show phrase ${idx + 1}: ${phrase}`"
              class="taste-focus drum-tick-btn relative flex h-7 w-7 items-center sm:w-8"
              @click="jumpToDrum(idx)"
            >
              <span class="drum-tick-track relative block h-[2.5px] w-full overflow-hidden rounded-full bg-[oklch(25.10%_0.0378_259.97/0.14)]">
                <span
                  v-if="activeDrum === idx"
                  :key="drumCycleKey"
                  class="drum-tick-fill absolute inset-0 rounded-full bg-accent"
                  :class="{ 'is-running': drumRunning }"
                ></span>
              </span>
            </button>
            <span class="ml-1.5 taste-mono taste-tabular text-[11px] text-ink-soft/75">
              {{ String(activeDrum + 1).padStart(2, '0') }}/{{ String(drumPhrases.length).padStart(2, '0') }}
            </span>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <UiButton as="NuxtLink" to="/projects" variant="primary">Selected work</UiButton>
          <NuxtLink
            to="/blog"
            class="taste-focus taste-mono inline-flex min-h-[40px] items-center gap-1.5 text-[13px] text-ink-soft transition-colors duration-150 hover:text-ink hover:underline hover:underline-offset-4"
          >
            <span>Read the blog</span>
            <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Row 2: Dark Interactive Capabilities Band (real evidence, no fake CLI commands) -->
    <section aria-labelledby="capabilities-heading" class="bento-tile-dark p-7 sm:p-10 lg:p-14">
      <div class="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div class="lg:col-span-6">
          <h2 id="capabilities-heading" class="m-0 max-w-[18ch] text-[27.5px] font-normal leading-[1.15] tracking-[-0.02em] text-ink-dark">
            Frontend craft backed by systems judgment
          </h2>

          <div class="relative mt-7 space-y-2 pl-4">
            <span
              class="pointer-events-none absolute bottom-2 left-0 top-2 w-px bg-[var(--taste-dark-line)]"
              aria-hidden="true"
            ></span>
            <span
              class="cap-rail pointer-events-none absolute left-[-0.5px] top-0 w-[2px] rounded-full bg-accent-mid"
              aria-hidden="true"
              :style="railStyle"
            ></span>

            <div
              v-for="(capability, index) in capabilities"
              :key="capability.title"
              :ref="(el) => setCapRowRef(el, index)"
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
            <UiButton as="NuxtLink" to="/about" variant="dark">
              Experience &amp; stack
              <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
            </UiButton>
          </div>
        </div>

        <!-- Right dark evidence pane -->
        <div class="lg:col-span-6">
          <div class="rounded-[14px] border taste-hairline-dark bg-dark-panel p-5 sm:p-6">
            <div class="flex items-center justify-between border-b taste-hairline-dark pb-3.5 taste-mono text-[12px] text-dark-muted">
              <span class="text-ink-dark">{{ currentCapability.title }}</span>
              <span>{{ currentCapability.tag }}</span>
            </div>

            <dl class="mt-3 m-0 divide-y divide-[oklch(78.26%_0.0271_259.05/0.1)]">
              <div
                v-for="metric in currentCapability.metrics"
                :key="metric.label"
                class="flex items-baseline justify-between gap-4 py-3.5 last:pb-0"
              >
                <dt class="taste-mono text-[12px] text-dark-muted">{{ metric.label }}</dt>
                <dd class="m-0 taste-tabular text-right text-[14px] font-normal tracking-[-0.01em] text-ink-dark">{{ metric.value }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <!-- Row 3: Selected Work Showcase Pair -->
    <section aria-labelledby="home-work-heading" class="grid gap-2 sm:gap-3 lg:grid-cols-2">
      <h2 id="home-work-heading" class="sr-only">Selected work</h2>
      <article
        v-for="project in featuredProjects"
        :key="project.title"
        class="bento-tile-paper group flex flex-col justify-between p-3 sm:p-3.5"
      >
        <div>
          <a
            :href="project.link"
            target="_blank"
            rel="noopener noreferrer"
            class="taste-focus taste-image-frame block bg-surface"
            :aria-label="`Open ${project.title}`"
          >
            <picture v-if="project.imageDark" class="block">
              <source media="(prefers-color-scheme: dark)" :srcset="project.imageDark" />
              <img
                :src="project.image"
                :alt="project.imageAlt"
                class="h-[15rem] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transition-none sm:h-[19rem]"
              />
            </picture>
            <img
              v-else
              :src="project.image"
              :alt="project.imageAlt"
              class="h-[15rem] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transition-none sm:h-[19rem]"
            />
          </a>

          <div class="mt-5 px-3 sm:px-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 rounded-full border taste-hairline bg-surface px-2.5 py-0.5 taste-mono text-[11px] text-ink">
                <span class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true"></span>
                {{ project.status }}
              </span>
              <span class="taste-mono text-[11.5px] text-ink-soft">{{ project.stack }}</span>
            </div>

            <h3 class="mt-3 m-0 text-[21.2px] font-medium leading-[1.25] tracking-[-0.015em] text-ink">
              {{ project.title }}
              <span class="font-normal text-ink-soft"> {{ project.summary }}</span>
            </h3>
          </div>
        </div>

        <div class="mt-5 flex items-center justify-between gap-3 px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
          <a
            :href="project.link"
            target="_blank"
            rel="noopener noreferrer"
            class="taste-focus inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-4 py-2 text-[14px] font-normal text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.96] motion-reduce:transition-none"
          >
            <span>Open project</span>
            <ArrowUpRightIcon class="h-4 w-4" aria-hidden="true" />
          </a>
          <NuxtLink
            :to="project.secondaryTo"
            class="taste-focus taste-mono inline-flex min-h-[40px] items-center gap-1.5 text-[12.5px] text-ink-soft transition-colors duration-150 hover:text-ink hover:underline hover:underline-offset-4"
          >
            <span>{{ project.secondaryLabel }}</span>
            <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
          </NuxtLink>
        </div>
      </article>
    </section>

    <!-- Row 4: Clean Closing CTA Band (no redundant React/Vue repetition) -->
    <section
      aria-labelledby="home-cta-heading"
      class="bento-tile flex flex-col justify-between gap-8 p-7 sm:p-10 lg:flex-row lg:items-center lg:p-12"
    >
      <div>
        <h2 id="home-cta-heading" class="m-0 text-[27.5px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[29.7px]">
          Let’s work together.
          <span class="block font-normal text-ink-soft">Hiring for a senior frontend role or scoping a product?</span>
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <UiButton as="NuxtLink" to="/contact" variant="primary" class="!pl-3.5">
          <span class="grid h-6 w-6 place-items-center rounded-full transition-colors duration-150 group-hover:bg-surface group-hover:text-ink">
            <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          Start a conversation
        </UiButton>
        <UiButton as="a" href="/serhii-resnianskyi-cv.pdf" variant="ghost">
          <ArrowDownTrayIcon class="h-4 w-4" aria-hidden="true" />
          Download résumé
        </UiButton>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { ArrowRightIcon, ArrowDownTrayIcon, ArrowUpRightIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import UiButton from '~/components/ui/UiButton.vue'

const { experienceYears } = useAppConfig()

const drumPhrases = [
  'scalable web apps.',
  'React & Vue systems.',
  'fast user interfaces.',
  'browser-native tools.',
  'clean architecture.',
] as const

const activeDrum = ref(0)
const drumCycleKey = ref(0)
const drumRunning = ref(false)
const prefersReducedMotion = ref(false)
const finePointer = ref(false)
let drumTimer: ReturnType<typeof setInterval> | null = null

const getDrumStyle = (index: number) => {
  const n = drumPhrases.length
  const d = (index - activeDrum.value + n) % n
  if (d === 0) {
    return {
      transform: 'translateY(0px) rotateX(0deg) scale(1)',
      color: 'var(--taste-accent)',
      opacity: '1',
      filter: 'blur(0px)',
    }
  }
  if (d <= 3) {
    const y = d * 36 - (d - 1) * 4
    const rx = -d * 14
    const sc = 1 - d * 0.045
    const op = [1, 0.42, 0.24, 0.11][d]
    return {
      transform: `translateY(${y}px) rotateX(${rx}deg) scale(${sc})`,
      color: 'var(--taste-dark-muted)',
      opacity: String(op),
      filter: `blur(${d > 2 ? 0.6 : 0}px)`,
    }
  }
  return {
    transform: 'translateY(-28px) rotateX(18deg) scale(0.95)',
    color: 'var(--taste-dark-muted)',
    opacity: '0',
    filter: 'blur(3px)',
  }
}

function startDrumTimer() {
  if (drumTimer) clearInterval(drumTimer)
  if (prefersReducedMotion.value) return
  drumTimer = setInterval(() => {
    activeDrum.value = (activeDrum.value + 1) % drumPhrases.length
    drumCycleKey.value += 1
  }, 2200)
}

function jumpToDrum(index: number) {
  activeDrum.value = index
  drumCycleKey.value += 1
  startDrumTimer()
}

// Pointer-tracked specular highlight on iridescent hero tile
const heroTileRef = ref<HTMLElement | null>(null)
const heroPointer = ref({ x: 240, y: 180, active: false })

function onHeroPointerMove(e: PointerEvent) {
  if (!finePointer.value || prefersReducedMotion.value || !heroTileRef.value) return
  const rect = heroTileRef.value.getBoundingClientRect()
  heroPointer.value = {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
    active: true,
  }
}

function onHeroPointerLeave() {
  heroPointer.value = { ...heroPointer.value, active: false }
}

const heroSpecularStyle = computed(() => ({
  transform: `translate3d(${heroPointer.value.x}px, ${heroPointer.value.y}px, 0)`,
  opacity: heroPointer.value.active ? '0.42' : '0',
}))

// Live Europe/Kyiv clock (hydration-safe client-mounted)
const kyivTime = ref('')
const isKyivDaytime = ref(true)
let clockTimer: ReturnType<typeof setInterval> | null = null

function updateKyivClock() {
  try {
    const now = new Date()
    kyivTime.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Kyiv',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now)
    const hourNum = Number.parseInt(
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Kyiv',
        hour: '2-digit',
        hour12: false,
      }).format(now),
      10,
    )
    isKyivDaytime.value = hourNum >= 9 && hourNum < 19
  } catch {
    kyivTime.value = ''
  }
}

// Gliding cobalt indicator rail in dark Capabilities band
const activeCapability = ref(0)
const currentCapability = computed(() => capabilities[activeCapability.value] ?? capabilities[0])
const capRowRefs = ref<Array<HTMLElement | null>>([])
const railMetrics = ref({ top: 6, height: 34 })

function setCapRowRef(el: Element | ComponentPublicInstance | null, index: number) {
  capRowRefs.value[index] = el instanceof HTMLElement ? el : null
}

function updateRail() {
  const row = capRowRefs.value[activeCapability.value]
  if (!row) return
  railMetrics.value = {
    top: row.offsetTop + 6,
    height: Math.max(28, row.offsetHeight - 12),
  }
}

const railStyle = computed(() => ({
  transform: `translateY(${railMetrics.value.top}px)`,
  height: `${railMetrics.value.height}px`,
}))

watch(activeCapability, () => {
  nextTick(updateRail)
})

onMounted(() => {
  prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  finePointer.value = window.matchMedia('(hover: hover) and (pointer: fine)').matches

  updateKyivClock()
  clockTimer = setInterval(updateKyivClock, 30000)

  nextTick(updateRail)
  window.addEventListener('resize', updateRail)

  if (!prefersReducedMotion.value) {
    drumRunning.value = true
    startDrumTimer()
  }
})

onBeforeUnmount(() => {
  if (drumTimer) clearInterval(drumTimer)
  if (clockTimer) clearInterval(clockTimer)
  window.removeEventListener('resize', updateRail)
})

const featuredProjects = [
  {
    title: 'Yata.',
    summary: 'Privacy-first translation workspace with streaming cloud & on-device offline engines and inline alternatives.',
    status: 'Live',
    stack: 'Svelte 5 · SvelteKit · Cloudflare',
    link: 'https://yata.to/',
    secondaryTo: '/blog/building-yata-a-translation-app-in-a-couple-of-evenings',
    secondaryLabel: 'Case study',
    image: '/images/blog/yata-light.png',
    imageDark: '/images/blog/yata-dark.png',
    imageAlt: 'Yata translating English text into Ukrainian',
  },
  {
    title: 'YAFFW.',
    summary: 'Local-first browser media editor for video cutting, multi-clip sequences, and multitrack audio mixing.',
    status: 'Open source',
    stack: 'React 19 · WebCodecs · WebGPU',
    link: 'https://yaffw.serhii-resnyanskyi.workers.dev/',
    secondaryTo: '/projects',
    secondaryLabel: 'All projects',
    image: '/images/yaffw-workbench-light.jpg',
    imageDark: '/images/yaffw-workbench-dark.jpg',
    imageAlt: 'YAFFW browser-native media editor showing video preview, audio waveform timeline, and export panel',
  },
] as const

const capabilities = [
  {
    title: 'Frontend Engineering',
    description: 'Accessible, keyboard-friendly interfaces built in React, Vue, and TypeScript with clear component boundaries.',
    tag: 'ui · systems',
    metrics: [
      { label: 'primary frameworks', value: 'React, Vue 3, Nuxt, Next.js' },
      { label: 'state & routing', value: 'Pinia, Redux Toolkit, TanStack' },
      { label: 'testing', value: 'Playwright E2E, Jest' },
      { label: 'styling', value: 'Tailwind CSS, SCSS, Design Systems' },
    ],
  },
  {
    title: 'Performance Optimization',
    description: 'Cutting load times and frame drops through bundle chunking, rendering profiling, and leaner client-side data paths.',
    tag: 'perf · vitals',
    metrics: [
      { label: 'paybis widget fcp', value: '2.5× faster first paint' },
      { label: 'median connection', value: '25 ms latency' },
      { label: 'ci pipeline', value: '65% shorter runs' },
      { label: 'data viz rendering', value: '50% faster frame times' },
    ],
  },
  {
    title: 'Architecture & Modernization',
    description: 'Offline-first patterns, clean module seams, and low-risk migrations from legacy builds and frameworks.',
    tag: 'arch · scale',
    metrics: [
      { label: 'offline-first', value: 'IndexedDB sync & local cache' },
      { label: 'build tooling', value: 'Webpack → Vite (−60% build time)' },
      { label: 'compliance', value: 'MiCA, DORA & GDPR consent flows' },
      { label: 'edge & cloud', value: 'Cloudflare Workers, D1, R2, AWS' },
    ],
  },
] as const
</script>

<style scoped>
.hero-specular {
  background: radial-gradient(circle, oklch(100% 0 0 / 0.85) 0%, oklch(100% 0 0 / 0) 68%);
  transition: opacity 280ms cubic-bezier(0.23, 1, 0.32, 1);
  will-change: transform, opacity;
}

.cap-rail {
  transition:
    transform 240ms cubic-bezier(0.23, 1, 0.32, 1),
    height 240ms cubic-bezier(0.23, 1, 0.32, 1);
}

.drum-stage {
  perspective: 480px;
}

.drum-item {
  transform-origin: left center;
  will-change: transform, opacity, filter;
  transition:
    transform 600ms var(--taste-ease),
    opacity 600ms var(--taste-ease),
    color 350ms ease,
    filter 600ms var(--taste-ease);
}

.drum-tick-track {
  transition: background-color 150ms ease-out;
}

@keyframes drum-tick-cadence {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.drum-tick-fill {
  transform-origin: left center;
  transform: scaleX(0);
  will-change: transform;
}

.drum-tick-fill.is-running {
  animation: drum-tick-cadence 2200ms linear forwards;
}

@media (hover: hover) and (pointer: fine) {
  .drum-tick-btn:not([aria-selected="true"]):hover .drum-tick-track {
    background-color: oklch(25.10% 0.0378 259.97 / 0.28);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-specular {
    display: none;
  }

  .cap-rail,
  .drum-item,
  .drum-tick-track {
    transition: none;
  }

  .drum-tick-fill,
  .drum-tick-fill.is-running {
    animation: none;
    transform: scaleX(1);
  }
}
</style>
