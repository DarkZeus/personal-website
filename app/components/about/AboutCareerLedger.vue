<template>
  <UiBentoTile
    as="section"
    tone="dark"
    padding="editorial"
    aria-labelledby="experience-heading"
    class="lg:py-20"
  >
    <div class="flex flex-wrap items-baseline justify-between gap-4 pb-5">
      <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2
          id="experience-heading"
          class="m-0 text-[27.5px] font-normal leading-[1.15] tracking-[-0.02em] text-ink-dark"
        >
          Experience
        </h2>
        <span
          v-if="hoveredSpanRole !== null"
          class="font-mono tabular-nums text-[12px] text-dark-muted"
        >
          {{ workExperience[hoveredSpanRole]?.company }} · {{ workExperience[hoveredSpanRole]?.years }}
        </span>
      </div>

      <UiButton
        variant="dark"
        size="sm"
        mono
        :aria-expanded="showAllRoles"
        @click="toggleShowAllRoles()"
      >
        <span>{{ showAllRoles ? 'Interactive view' : 'Expand all roles' }}</span>
        <ChevronDownIcon
          class="exp-chevron h-3.5 w-3.5 text-dark-muted"
          :class="{ 'is-rotated': showAllRoles }"
          aria-hidden="true"
        />
      </UiButton>
    </div>

    <!-- Dynamic hairline proportional career span bar embedded as the section divider -->
    <div
      class="pb-1"
      :aria-label="`Proportional career timeline from ${spanStartYear} to ${spanEndLabel}`"
    >
      <div class="flex items-center gap-2">
        <span class="font-mono tabular-nums text-[10.5px] text-dark-muted/70">
          {{ spanStartYear }}
        </span>
        <div class="flex flex-1 items-center gap-1">
          <button
            v-for="seg in chronologicalSegments"
            :key="seg.role.id"
            type="button"
            class="exp-span-seg taste-focus-dark flex h-5 items-center"
            :style="{ flexGrow: seg.weight }"
            :aria-label="`${seg.role.company} (${seg.role.years})`"
            :aria-pressed="!showAllRoles && activeRole === seg.index"
            @mouseenter="hoveredSpanRole = seg.index"
            @mouseleave="hoveredSpanRole = null"
            @focus="hoveredSpanRole = seg.index"
            @blur="hoveredSpanRole = null"
            @click="selectRoleFromTimeline(seg.index)"
          >
            <span
              class="exp-span-bar block h-[2px] w-full rounded-full"
              :class="
                !showAllRoles && activeRole === seg.index
                  ? 'bg-accent-bright'
                  : 'bg-[oklch(78.26%_0.0271_259.05/0.2)]'
              "
            />
          </button>
        </div>
        <span class="font-mono tabular-nums text-[10.5px] text-dark-muted/70">
          {{ spanEndLabel }}
        </span>
      </div>
    </div>

    <!-- Measured-height morphing wrapper -->
    <div
      ref="ledgerWrapRef"
      class="exp-height-wrap"
      :style="morphHeight !== null ? { height: `${morphHeight}px` } : undefined"
      @transitionend="onHeightTransitionEnd"
    >
      <div ref="ledgerInnerRef">
        <!-- Interactive master-detail view -->
        <div v-if="!showAllRoles" class="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div
            ref="tablistRef"
            class="relative space-y-1 lg:col-span-5"
            role="tablist"
            aria-label="Work experience roles"
            aria-orientation="vertical"
            @keydown="onTablistKeydown"
          >
            <!-- GPU-composited gliding active highlight pill (borderless, no side stripe) -->
            <span
              class="exp-active-pill"
              :class="{ 'is-ready': railReady }"
              :style="railStyle"
              aria-hidden="true"
            />

            <button
              v-for="(role, index) in workExperience"
              :key="`${role.company}-${role.title}`"
              :ref="bindTabRef(index)"
              type="button"
              role="tab"
              :tabindex="activeRole === index ? 0 : -1"
              :aria-selected="activeRole === index"
              class="exp-role-tab taste-focus-dark relative z-10 flex w-full items-start justify-between gap-4 rounded-[12px] px-4 py-3.5 text-left"
              :data-active="activeRole === index ? '' : undefined"
              @click="selectRole(index, false)"
            >
              <div class="min-w-0">
                <span
                  class="exp-role-company block text-[17px] font-medium leading-[1.25] tracking-[-0.015em]"
                  :class="activeRole === index ? 'text-ink-dark' : 'text-dark-muted'"
                >
                  {{ role.company }}
                </span>
                <p class="mt-1 m-0 text-[13.5px] leading-[1.4] text-dark-muted">
                  {{ role.title }}
                </p>
              </div>

              <span
                class="shrink-0 font-mono tabular-nums text-[12px] transition-colors duration-150"
                :class="activeRole === index ? 'text-accent-bright' : 'text-dark-muted'"
              >
                {{ role.years }}
              </span>
            </button>
          </div>

          <div class="lg:col-span-7" role="tabpanel">
            <div class="rounded-[14px] bg-dark-panel p-6 sm:p-8">
              <Transition :name="roleTransitionName" mode="out-in">
                <div :key="currentRole.id">
                  <div class="flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <h3 class="m-0 text-[20px] font-medium tracking-[-0.015em] text-ink-dark">
                        {{ currentRole.company }}
                      </h3>
                      <p class="mt-1 m-0 text-[14px] text-dark-muted">{{ currentRole.title }}</p>
                    </div>
                    <span class="font-mono tabular-nums text-[12px] text-dark-muted">
                      {{ currentRole.duration }}
                    </span>
                  </div>

                  <p
                    v-if="currentRole.description"
                    class="mt-6 m-0 max-w-[60ch] text-[15px] leading-[1.65] text-ink-dark/85"
                  >
                    {{ currentRole.description }}
                  </p>

                  <ul v-if="currentRole.achievements.length" class="mt-6 m-0 list-none space-y-4 p-0">
                    <li
                      v-for="(achievement, aIdx) in currentRole.achievements"
                      :key="achievement"
                      class="exp-bullet relative pl-5 text-[14.5px] leading-[1.62] text-ink-dark/85"
                      :style="{ '--bullet-delay': lastNavWasKeyboard ? '0ms' : `${aIdx * 28}ms` }"
                    >
                      <span
                        class="absolute left-0 top-[0.62em] h-1.5 w-1.5 rounded-full bg-accent-bright"
                        aria-hidden="true"
                      />
                      {{ achievement }}
                    </li>
                  </ul>

                  <p v-if="currentRole.note" class="mt-5 m-0 font-mono text-[12px] text-dark-muted">
                    {{ currentRole.note }}
                  </p>

                  <div class="mt-7 border-t border-dark-line-subtle pt-4">
                    <p class="m-0 font-mono text-[12px] leading-[1.7] text-dark-muted">
                      {{ currentRole.technologies.join(' · ') }}
                    </p>
                  </div>
                </div>
              </Transition>
            </div>
          </div>
        </div>

        <!-- Full chronological ledger view -->
        <ol v-else class="mt-6 m-0 list-none divide-y divide-dark-line-subtle p-0">
          <li
            v-for="(role, rIdx) in workExperience"
            :key="`${role.company}-${role.title}`"
            class="exp-expanded-row grid gap-6 py-8 first:pt-4 last:pb-0 lg:grid-cols-12 lg:gap-12"
            :style="{ '--row-delay': `${rIdx * 35}ms` }"
          >
            <div class="lg:col-span-4">
              <h3 class="m-0 text-[18px] font-medium tracking-[-0.015em] text-ink-dark">
                {{ role.company }}
              </h3>
              <p class="mt-1 m-0 text-[14px] text-dark-muted">{{ role.title }}</p>
              <p class="mt-2 m-0 font-mono tabular-nums text-[12px] text-dark-muted">
                {{ role.duration }}
              </p>
            </div>
            <div class="lg:col-span-8">
              <p
                v-if="role.description"
                class="m-0 max-w-[64ch] text-[14.5px] leading-[1.62] text-ink-dark/85"
              >
                {{ role.description }}
              </p>
              <UiBulletList
                v-if="role.achievements.length"
                :items="role.achievements"
                tone="dark"
              />
              <p v-if="role.note" class="mt-3 m-0 font-mono text-[12px] text-dark-muted">
                {{ role.note }}
              </p>
              <p class="mt-4 m-0 font-mono text-[12px] leading-[1.7] text-dark-muted">
                {{ role.technologies.join(' · ') }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </UiBentoTile>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { ChevronDownIcon } from '@heroicons/vue/24/outline'
import { getWorkExperience, type WorkRole } from '~/data/about'

const workExperience = getWorkExperience()

const activeRole = ref(0)
const showAllRoles = ref(false)
const hoveredSpanRole = ref<number | null>(null)
const transitionDir = ref<'down' | 'up'>('down')
const lastNavWasKeyboard = ref(false)

// Hydration-safe reference date: matches SSR payload on hydrate, then refreshes to live client date on mount
const hydratedNowIso = useState('about-career-now', () => new Date().toISOString())
const now = ref<Date>(new Date(hydratedNowIso.value))

const currentRole = computed(() => workExperience[activeRole.value] ?? workExperience[0]!)
const isInteractive = computed(() => !showAllRoles.value)

const {
  containerRef: tablistRef,
  style: railStyle,
  ready: railReady,
  setItemRef,
  getItem,
  measure: measureRail,
} = useGlidingIndicator({
  activeIndex: activeRole,
  enabled: isInteractive,
  observeWindowResize: true,
})

function bindTabRef(index: number) {
  return (el: Element | ComponentPublicInstance | null) => {
    setItemRef(el, index)
  }
}

function parseIsoDate(iso: string): { year: number; month: number; day: number } {
  const [y = 2017, m = 1, d = 1] = iso.split('-').map(Number)
  return { year: y, month: m, day: d }
}

function getRoleDurationMonths(role: WorkRole, referenceDate: Date): number {
  const start = parseIsoDate(role.startDate)
  const end = role.endDate
    ? parseIsoDate(role.endDate)
    : {
        year: referenceDate.getFullYear(),
        month: referenceDate.getMonth() + 1,
        day: referenceDate.getDate(),
      }
  const wholeMonths = (end.year - start.year) * 12 + (end.month - start.month)
  const partialMonth = (end.day - start.day) / 30
  return Math.max(wholeMonths + partialMonth, 1)
}

const spanStartYear = computed(() =>
  Math.min(...workExperience.map((role) => parseIsoDate(role.startDate).year)),
)

const spanEndLabel = computed(() => {
  if (workExperience.some((role) => !role.endDate)) return 'Now'
  const latestEndYear = Math.max(
    ...workExperience.map((role) => parseIsoDate(role.endDate ?? role.startDate).year),
  )
  return String(latestEndYear)
})

const chronologicalSegments = computed(() =>
  workExperience
    .map((role, index) => {
      const months = getRoleDurationMonths(role, now.value)
      return {
        role,
        index,
        months,
        weight: Math.max(Math.round(months * 10) / 10, 6),
      }
    })
    .sort((a, b) => a.role.startDate.localeCompare(b.role.startDate)),
)

const roleTransitionName = computed(() => {
  if (lastNavWasKeyboard.value) return 'exp-panel-instant'
  return transitionDir.value === 'down' ? 'exp-panel-down' : 'exp-panel-up'
})

function selectRole(index: number, viaKeyboard: boolean) {
  if (index === activeRole.value || index < 0 || index >= workExperience.length) return
  transitionDir.value = index > activeRole.value ? 'down' : 'up'
  lastNavWasKeyboard.value = viaKeyboard
  activeRole.value = index
  nextTick(measureRail)
}

function selectRoleFromTimeline(index: number) {
  if (showAllRoles.value) {
    activeRole.value = index
    toggleShowAllRoles(false)
    return
  }
  selectRole(index, false)
}

function onTablistKeydown(e: KeyboardEvent) {
  let nextIndex = activeRole.value
  if (e.key === 'ArrowDown') {
    nextIndex = (activeRole.value + 1) % workExperience.length
  } else if (e.key === 'ArrowUp') {
    nextIndex = (activeRole.value - 1 + workExperience.length) % workExperience.length
  } else if (e.key === 'Home') {
    nextIndex = 0
  } else if (e.key === 'End') {
    nextIndex = workExperience.length - 1
  } else {
    return
  }
  e.preventDefault()
  selectRole(nextIndex, true)
  getItem(nextIndex)?.focus()
}

// Measured-height morph for interactive <-> expanded toggle
const ledgerWrapRef = ref<HTMLElement | null>(null)
const ledgerInnerRef = ref<HTMLElement | null>(null)
const morphHeight = ref<number | null>(null)
let morphFallbackTimer: ReturnType<typeof setTimeout> | null = null

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

async function toggleShowAllRoles(nextState?: boolean) {
  const targetExpanded = typeof nextState === 'boolean' ? nextState : !showAllRoles.value
  if (targetExpanded === showAllRoles.value) return

  const wrap = ledgerWrapRef.value
  const inner = ledgerInnerRef.value
  if (!wrap || !inner || prefersReducedMotion()) {
    showAllRoles.value = targetExpanded
    if (!showAllRoles.value) {
      await nextTick()
      measureRail()
    }
    return
  }

  if (morphFallbackTimer) clearTimeout(morphFallbackTimer)
  const startHeight = wrap.getBoundingClientRect().height
  morphHeight.value = startHeight
  showAllRoles.value = targetExpanded
  await nextTick()

  if (!showAllRoles.value) {
    railReady.value = false
    measureRail()
    requestAnimationFrame(() => {
      railReady.value = true
    })
  }

  const targetHeight = inner.getBoundingClientRect().height
  if (Math.abs(targetHeight - startHeight) < 1) {
    morphHeight.value = null
    return
  }

  requestAnimationFrame(() => {
    morphHeight.value = targetHeight
    morphFallbackTimer = setTimeout(() => {
      morphHeight.value = null
    }, 320)
  })
}

function onHeightTransitionEnd(e: TransitionEvent) {
  if (e.propertyName === 'height') {
    if (morphFallbackTimer) clearTimeout(morphFallbackTimer)
    morphHeight.value = null
  }
}

onMounted(() => {
  now.value = new Date()
})

onBeforeUnmount(() => {
  if (morphFallbackTimer) clearTimeout(morphFallbackTimer)
})
</script>

<style scoped>
.exp-chevron {
  transition: transform 180ms var(--ease-snappy);
}

.exp-chevron.is-rotated {
  transform: rotate(180deg);
}

.exp-span-bar {
  transition:
    background-color 180ms ease-out,
    transform 180ms var(--ease-snappy);
}

/* Measured-height morph wrapper */
.exp-height-wrap {
  overflow: hidden;
  transition: height 250ms var(--ease-snappy);
}

/* Gliding active surface pill */
.exp-active-pill {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  border-radius: 12px;
  background: oklch(100% 0 0 / 0.055);
  pointer-events: none;
}

.exp-active-pill.is-ready {
  transition:
    transform 220ms var(--ease-snappy),
    height 220ms var(--ease-snappy),
    opacity 160ms ease-out;
}

.exp-role-tab {
  transition:
    background-color 160ms ease-out,
    transform 150ms var(--ease-snappy);
}

.exp-role-tab:active {
  transform: scale(0.99);
}

.exp-role-company {
  transition:
    color 160ms ease-out,
    transform 180ms var(--ease-snappy);
}

/* Directional role crossfade */
.exp-panel-down-enter-active,
.exp-panel-up-enter-active {
  transition:
    opacity 180ms var(--ease-snappy),
    transform 180ms var(--ease-snappy),
    filter 180ms var(--ease-snappy);
}

.exp-panel-down-leave-active,
.exp-panel-up-leave-active {
  transition:
    opacity 110ms ease-out,
    transform 110ms ease-out,
    filter 110ms ease-out;
}

.exp-panel-down-enter-from {
  opacity: 0;
  transform: translateY(6px);
  filter: blur(1.5px);
}

.exp-panel-down-leave-to {
  opacity: 0;
  transform: translateY(-4px);
  filter: blur(1px);
}

.exp-panel-up-enter-from {
  opacity: 0;
  transform: translateY(-6px);
  filter: blur(1.5px);
}

.exp-panel-up-leave-to {
  opacity: 0;
  transform: translateY(4px);
  filter: blur(1px);
}

.exp-panel-instant-enter-active,
.exp-panel-instant-leave-active {
  transition: none;
}

@keyframes exp-bullet-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.exp-bullet {
  animation: exp-bullet-in 200ms var(--ease-snappy) both;
  animation-delay: var(--bullet-delay, 0ms);
}

.exp-expanded-row {
  animation: exp-bullet-in 220ms var(--ease-snappy) both;
  animation-delay: var(--row-delay, 0ms);
}

@media (hover: hover) and (pointer: fine) {
  .exp-span-seg:hover .exp-span-bar {
    transform: scaleY(2);
    background-color: var(--color-accent-bright);
  }

  .exp-role-tab:not([data-active]):hover {
    background-color: oklch(100% 0 0 / 0.02);
  }

  .exp-role-tab:not([data-active]):hover .exp-role-company {
    color: oklch(96.58% 0.0091 258.34 / 0.85);
    transform: translateX(2px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .exp-bullet,
  .exp-expanded-row {
    animation: none;
  }

  .exp-active-pill.is-ready,
  .exp-height-wrap,
  .exp-role-tab,
  .exp-role-company,
  .exp-chevron,
  .exp-span-bar {
    transition: none;
  }

  .exp-panel-down-enter-active,
  .exp-panel-up-enter-active,
  .exp-panel-down-leave-active,
  .exp-panel-up-leave-active {
    transition: opacity 100ms ease;
  }

  .exp-panel-down-enter-from,
  .exp-panel-down-leave-to,
  .exp-panel-up-enter-from,
  .exp-panel-up-leave-to {
    transform: none;
    filter: none;
  }
}
</style>
