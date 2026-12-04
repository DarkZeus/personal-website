<template>
  <section aria-labelledby="home-heading" class="grid gap-2 sm:gap-3 lg:grid-cols-12">
    <!-- Left iridescent hero tile with pointer-tracked specular light -->
    <div
      ref="heroTileRef"
      class="bento-mesh relative flex min-h-[26rem] flex-col justify-between p-7 sm:min-h-[34rem] sm:p-10 lg:col-span-7 lg:min-h-[min(calc(100svh-5.75rem),51rem)] lg:p-12"
      @pointermove="onHeroPointerMove"
      @pointerleave="onHeroPointerLeave"
    >
      <span
        class="hero-specular pointer-events-none absolute -left-48 -top-48 h-96 w-96 rounded-full"
        aria-hidden="true"
        :style="heroSpecularStyle"
      />

      <div class="relative z-10 flex items-center justify-between gap-4">
        <UiStatusPill to="/contact" tone="glass" size="md" dot="accent">
          {{ profile.availabilityLabel }}
        </UiStatusPill>
        <span class="font-mono text-[12px] text-ink/65">React · Vue · TypeScript</span>
      </div>

      <div class="relative z-10 my-10 max-w-[34rem]">
        <h1
          id="home-heading"
          class="m-0 text-[clamp(2rem,3.1vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-ink"
        >
          {{ profile.name }}.
          <span class="block font-normal text-ink/62">Software engineer building fast web products.</span>
        </h1>
        <p class="mt-5 max-w-[44ch] text-[15px] leading-[1.55] tracking-[-0.005em] text-ink/72">
          {{ experienceYears }} shipping production interfaces, frontend architecture, and performance work in React, Vue, and TypeScript.
        </p>
      </div>

      <div class="relative z-10 flex flex-wrap items-center gap-2.5">
        <UiButton to="/contact" variant="primary">
          <template #leading-badge>
            <ArrowRightIcon class="h-3.5 w-3.5" />
          </template>
          Get in touch
        </UiButton>
        <UiButton to="/about" variant="glass">About me</UiButton>
      </div>
    </div>

    <!-- Right pure-white perspective drum tile -->
    <UiBentoTile
      as="div"
      tone="paper"
      padding="default"
      class="relative flex min-h-[24rem] flex-col justify-between sm:min-h-[30rem] lg:col-span-5 lg:min-h-[min(calc(100svh-5.75rem),51rem)]"
    >
      <div class="flex min-h-[32px] flex-wrap items-center justify-between gap-3">
        <span class="font-mono tabular-nums text-[12px] text-ink-soft">
          {{ profile.location }} · {{ experienceYears }}
        </span>
        <UiStatusPill
          v-if="kyivTime"
          tone="surface"
          size="sm"
          :dot="isKyivDaytime ? 'accent' : 'muted'"
          tabular
          class="min-h-[28px]"
          :title="isKyivDaytime ? 'Local daytime in Europe/Kyiv' : 'Local evening in Europe/Kyiv'"
        >
          <span>Kyiv · {{ kyivTime }}</span>
        </UiStatusPill>
      </div>

      <div class="my-8">
        <p class="m-0 text-[clamp(1.65rem,2.3vw,2.05rem)] font-medium leading-[1.16] tracking-[-0.02em] text-ink">
          I design &amp; engineer
        </p>
        <div class="drum-stage relative mt-1 h-[10.5rem] overflow-hidden" aria-live="off">
          <div
            v-for="(phrase, index) in heroDrumItems"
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
            v-for="(phrase, idx) in heroDrumItems"
            :key="phrase"
            type="button"
            role="tab"
            :aria-selected="activeDrum === idx"
            :aria-label="`Show phrase ${idx + 1}: ${phrase}`"
            class="taste-focus drum-tick-btn relative flex h-7 w-7 items-center sm:w-8"
            @click="jumpToDrum(idx)"
          >
            <span class="drum-tick-track relative block h-[2.5px] w-full overflow-hidden rounded-full bg-ink/14">
              <span
                v-if="activeDrum === idx"
                :key="`fill-${drumCycleKey}`"
                class="drum-tick-fill absolute inset-0 rounded-full bg-accent"
                :class="drumRunning ? (drumHandoff ? 'is-filling-handoff' : 'is-filling') : ''"
              />
              <span
                v-else-if="exitingDrum === idx"
                :key="`drain-${drumCycleKey}`"
                class="drum-tick-drain absolute inset-0 rounded-full bg-accent"
                @animationend="clearExitingDrum(idx)"
              />
            </span>
          </button>
          <span class="ml-1.5 font-mono tabular-nums text-[11px] text-ink-soft/75">
            {{ String(activeDrum + 1).padStart(2, '0') }}/{{ String(heroDrumItems.length).padStart(2, '0') }}
          </span>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <UiButton to="/projects" variant="primary">Selected work</UiButton>
        <UiInlineLink to="/blog">Read the blog</UiInlineLink>
      </div>
    </UiBentoTile>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowRightIcon } from '@heroicons/vue/24/outline'
import { heroDrumItems } from '~/data/home'
import { profile } from '~/data/profile'

const { experienceYears } = useAppConfig()

const activeDrum = ref(0)
const exitingDrum = ref<number | null>(null)
const drumHandoff = ref(false)
const drumCycleKey = ref(0)
const drumRunning = ref(false)
const prefersReducedMotion = ref(false)
const finePointer = ref(false)
let drumTimer: ReturnType<typeof setInterval> | null = null
let exitingTimer: ReturnType<typeof setTimeout> | null = null

const getDrumStyle = (index: number) => {
  const n = heroDrumItems.length
  const d = (index - activeDrum.value + n) % n
  if (d === 0) {
    return {
      transform: 'translateY(0px) rotateX(0deg) scale(1)',
      color: 'var(--color-accent)',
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
      color: 'var(--color-dark-muted)',
      opacity: String(op),
      filter: `blur(${d > 2 ? 0.6 : 0}px)`,
    }
  }
  return {
    transform: 'translateY(-28px) rotateX(18deg) scale(0.95)',
    color: 'var(--color-dark-muted)',
    opacity: '0',
    filter: 'blur(3px)',
  }
}

function clearExitingDrum(idx: number) {
  if (exitingDrum.value === idx) {
    exitingDrum.value = null
  }
  if (exitingTimer) {
    clearTimeout(exitingTimer)
    exitingTimer = null
  }
}

function startDrumTimer() {
  if (drumTimer) clearInterval(drumTimer)
  if (prefersReducedMotion.value) return
  drumTimer = setInterval(() => {
    const prev = activeDrum.value
    exitingDrum.value = prev
    drumHandoff.value = true
    activeDrum.value = (prev + 1) % heroDrumItems.length
    drumCycleKey.value += 1
    if (exitingTimer) clearTimeout(exitingTimer)
    exitingTimer = setTimeout(() => clearExitingDrum(prev), 520)
  }, 2200)
}

function jumpToDrum(index: number) {
  if (exitingTimer) {
    clearTimeout(exitingTimer)
    exitingTimer = null
  }
  exitingDrum.value = null
  drumHandoff.value = false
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
      timeZone: profile.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now)
    const hourNum = Number.parseInt(
      new Intl.DateTimeFormat('en-GB', {
        timeZone: profile.timezone,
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

onMounted(() => {
  prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  finePointer.value = window.matchMedia('(hover: hover) and (pointer: fine)').matches

  updateKyivClock()
  clockTimer = setInterval(updateKyivClock, 30000)

  if (!prefersReducedMotion.value) {
    drumRunning.value = true
    startDrumTimer()
  }
})

onBeforeUnmount(() => {
  if (drumTimer) clearInterval(drumTimer)
  if (exitingTimer) clearTimeout(exitingTimer)
  if (clockTimer) clearInterval(clockTimer)
})
</script>

<style scoped>
.hero-specular {
  background: radial-gradient(circle, oklch(100% 0 0 / 0.85) 0%, oklch(100% 0 0 / 0) 68%);
  transition: opacity 280ms var(--ease-snappy);
  will-change: transform, opacity;
}

.drum-stage {
  perspective: 480px;
}

.drum-item {
  transform-origin: left center;
  will-change: transform, opacity, filter;
  transition:
    transform 600ms var(--ease-editorial),
    opacity 600ms var(--ease-editorial),
    color 350ms ease,
    filter 600ms var(--ease-editorial);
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

@keyframes drum-tick-drain {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}

.drum-tick-fill {
  transform-origin: left center;
  transform: scaleX(0);
  will-change: transform;
}

.drum-tick-fill.is-filling {
  animation: drum-tick-cadence 2200ms linear forwards;
}

.drum-tick-fill.is-filling-handoff {
  animation: drum-tick-cadence 2140ms linear 60ms forwards;
}

.drum-tick-drain {
  transform-origin: right center;
  transform: scaleX(1);
  will-change: transform;
  animation: drum-tick-drain 420ms var(--ease-in-out) forwards;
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

  .drum-item,
  .drum-tick-track {
    transition: none;
  }

  .drum-tick-fill,
  .drum-tick-fill.is-filling,
  .drum-tick-fill.is-filling-handoff {
    animation: none;
    transform: scaleX(1);
  }

  .drum-tick-drain {
    display: none;
  }
}
</style>
