<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <!-- Band 1: Asymmetric Editorial Introduction -->
    <section
      aria-labelledby="about-heading"
      class="bento-tile-paper px-7 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-20"
    >
      <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        <div class="lg:col-span-5">
          <h1
            id="about-heading"
            class="m-0 text-[clamp(2.1rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.025em] text-ink"
          >
            About me.
          </h1>
          <p class="mt-3 m-0 taste-mono taste-tabular text-[13px] text-ink-soft">
            Chernihiv, Ukraine · {{ experienceYears }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-2.5">
            <UiButton as="a" href="/serhii-resnianskyi-cv.pdf" variant="primary" class="!pl-3.5">
              <span class="grid h-6 w-6 place-items-center rounded-full transition-colors duration-150 group-hover:bg-surface group-hover:text-ink">
                <ArrowDownTrayIcon class="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              Download résumé
            </UiButton>
            <UiButton as="NuxtLink" to="/contact" variant="ghost">Get in touch</UiButton>
          </div>
        </div>

        <div class="lg:col-span-7">
          <p class="m-0 max-w-[44ch] text-[clamp(1.2rem,1.8vw,1.45rem)] font-normal leading-[1.45] tracking-[-0.015em] text-ink">
            I’m a software engineer focused on fast interfaces and durable frontend architecture.
            <span class="text-ink-soft">
              Over the last {{ experienceYears }}, I’ve shipped embedded fintech widgets, data-heavy enterprise apps, and full-stack web tools—working closely with design and product from early prototypes through production.
            </span>
          </p>

          <dl class="mt-10 m-0 grid gap-6 border-t taste-hairline pt-7 sm:grid-cols-3">
            <div>
              <dt class="taste-mono text-[11.5px] text-ink-soft">Primary stack</dt>
              <dd class="mt-1.5 m-0 text-[14.5px] font-medium text-ink">React, Vue, TypeScript</dd>
            </div>
            <div>
              <dt class="taste-mono text-[11.5px] text-ink-soft">Recent impact</dt>
              <dd class="mt-1.5 m-0 taste-tabular text-[14.5px] font-medium text-ink">2.5× FCP · 25 ms · −65% CI</dd>
            </div>
            <div>
              <dt class="taste-mono text-[11.5px] text-ink-soft">Availability</dt>
              <dd class="mt-1.5 m-0 text-[14.5px] font-medium text-ink">Remote or hybrid</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Band 2: Interactive Career Ledger (Dark Band) -->
    <section
      aria-labelledby="experience-heading"
      class="bento-tile-dark px-7 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-20"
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
            class="taste-mono taste-tabular text-[12px] text-dark-muted"
          >
            {{ workExperience[hoveredSpanRole]?.company }} · {{ workExperience[hoveredSpanRole]?.years }}
          </span>
        </div>

        <button
          type="button"
          class="exp-toggle-btn taste-focus-dark inline-flex min-h-[40px] items-center gap-2 rounded-full bg-dark-surface px-4 py-2 taste-mono text-[12px] text-ink-dark/88"
          :aria-expanded="showAllRoles"
          @click="toggleShowAllRoles()"
        >
          <span>{{ showAllRoles ? 'Interactive view' : 'Expand all roles' }}</span>
          <ChevronDownIcon
            class="exp-chevron h-3.5 w-3.5 text-dark-muted"
            :class="{ 'is-rotated': showAllRoles }"
            aria-hidden="true"
          />
        </button>
      </div>

      <!-- Dynamic hairline proportional career span bar embedded as the section divider -->
      <div
        class="pb-1"
        :aria-label="`Proportional career timeline from ${spanStartYear} to ${spanEndLabel}`"
      >
        <div class="flex items-center gap-2">
          <span class="taste-mono taste-tabular text-[10.5px] text-dark-muted/70">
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
              ></span>
            </button>
          </div>
          <span class="taste-mono taste-tabular text-[10.5px] text-dark-muted/70">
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
              <!-- GPU-composited gliding active highlight pill (no side border) -->
              <span
                class="exp-active-pill"
                :class="{ 'is-ready': railReady }"
                :style="{
                  transform: `translateY(${railTop}px)`,
                  height: `${railHeight}px`,
                  opacity: railHeight > 0 ? 1 : 0,
                }"
                aria-hidden="true"
              ></span>

              <button
                v-for="(role, index) in workExperience"
                :key="`${role.company}-${role.title}`"
                :ref="(el) => setTabRef(el, index)"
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
                  class="shrink-0 taste-mono taste-tabular text-[12px] transition-colors duration-150"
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
                      <span class="taste-mono taste-tabular text-[12px] text-dark-muted">
                        {{ currentRole.duration }}
                      </span>
                    </div>

                    <p v-if="currentRole.description" class="mt-6 m-0 max-w-[60ch] text-[15px] leading-[1.65] text-ink-dark/85">
                      {{ currentRole.description }}
                    </p>

                    <ul v-if="currentRole.achievements.length" class="mt-6 m-0 space-y-4 p-0 list-none">
                      <li
                        v-for="(achievement, aIdx) in currentRole.achievements"
                        :key="achievement"
                        class="exp-bullet relative pl-5 text-[14.5px] leading-[1.62] text-ink-dark/85"
                        :style="{ '--bullet-delay': lastNavWasKeyboard ? '0ms' : `${aIdx * 28}ms` }"
                      >
                        <span class="absolute left-0 top-[0.62em] h-1.5 w-1.5 rounded-full bg-accent-bright" aria-hidden="true"></span>
                        {{ achievement }}
                      </li>
                    </ul>

                    <p v-if="currentRole.note" class="mt-5 m-0 taste-mono text-[12px] text-dark-muted">
                      {{ currentRole.note }}
                    </p>

                    <div class="mt-7 border-t border-[oklch(78.26%_0.0271_259.05/0.1)] pt-4">
                      <p class="m-0 taste-mono text-[12px] leading-[1.7] text-dark-muted">
                        {{ currentRole.technologies.join(' · ') }}
                      </p>
                    </div>
                  </div>
                </Transition>
              </div>
            </div>
          </div>

          <!-- Full chronological ledger view -->
          <ol v-else class="mt-6 m-0 divide-y divide-[oklch(78.26%_0.0271_259.05/0.1)] p-0 list-none">
            <li
              v-for="(role, rIdx) in workExperience"
              :key="`${role.company}-${role.title}`"
              class="exp-expanded-row grid gap-6 py-8 first:pt-4 last:pb-0 lg:grid-cols-12 lg:gap-12"
              :style="{ '--row-delay': `${rIdx * 35}ms` }"
            >
              <div class="lg:col-span-4">
                <h3 class="m-0 text-[18px] font-medium tracking-[-0.015em] text-ink-dark">{{ role.company }}</h3>
                <p class="mt-1 m-0 text-[14px] text-dark-muted">{{ role.title }}</p>
                <p class="mt-2 m-0 taste-mono taste-tabular text-[12px] text-dark-muted">{{ role.duration }}</p>
              </div>
              <div class="lg:col-span-8">
                <p v-if="role.description" class="m-0 max-w-[64ch] text-[14.5px] leading-[1.62] text-ink-dark/85">
                  {{ role.description }}
                </p>
                <ul v-if="role.achievements.length" class="m-0 space-y-3 p-0 list-none">
                  <li
                    v-for="achievement in role.achievements"
                    :key="achievement"
                    class="relative pl-5 text-[14.5px] leading-[1.6] text-ink-dark/85"
                  >
                    <span class="absolute left-0 top-[0.62em] h-1.5 w-1.5 rounded-full bg-accent-bright" aria-hidden="true"></span>
                    {{ achievement }}
                  </li>
                </ul>
                <p v-if="role.note" class="mt-3 m-0 taste-mono text-[12px] text-dark-muted">{{ role.note }}</p>
                <p class="mt-4 m-0 taste-mono text-[12px] leading-[1.7] text-dark-muted">
                  {{ role.technologies.join(' · ') }}
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- Band 3: Technical Range (Clean Editorial Ledger + Hairline Filter) -->
    <section
      aria-labelledby="skills-heading"
      class="bento-tile-paper px-7 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-20"
    >
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-4">
          <h2
            id="skills-heading"
            class="m-0 text-[27.5px] font-normal leading-[1.18] tracking-[-0.02em] text-ink"
          >
            Technical range.
            <span class="block text-ink-soft">Tools I reach for in production.</span>
          </h2>

          <!-- Whisper-quiet hairline filter (zero box/card clutter, zero layout shift) -->
          <div class="mt-6 max-w-[260px]">
            <label for="about-stack-filter" class="sr-only">Filter technical skills</label>
            <div class="flex items-center gap-2 border-b taste-hairline pb-1.5 transition-colors duration-150 focus-within:border-accent">
              <MagnifyingGlassIcon class="h-3.5 w-3.5 shrink-0 text-ink-soft" aria-hidden="true" />
              <input
                id="about-stack-filter"
                ref="filterInputRef"
                v-model="stackQuery"
                type="text"
                autocomplete="off"
                spellcheck="false"
                placeholder="Filter tools…"
                class="w-full border-0 bg-transparent p-0 taste-mono text-[12.5px] text-ink placeholder:text-ink-soft/60 focus:outline-none"
                @keydown.esc.prevent="clearFilterAndBlur"
              />
              <button
                v-if="normalizedQuery"
                type="button"
                class="stack-clear-btn taste-focus shrink-0 taste-mono text-[11px] text-ink-soft"
                @click="stackQuery = ''"
              >
                Clear
              </button>
            </div>
            <p class="mt-2 min-h-[1.25rem] m-0 taste-mono taste-tabular text-[11.5px] text-ink-soft">
              <template v-if="normalizedQuery">
                {{ matchCount }} of {{ totalSkillsCount }} tools matched
              </template>
              <template v-else>
                {{ totalSkillsCount }} tools across {{ skillGroups.length }} areas
              </template>
            </p>
          </div>
        </div>

        <dl class="m-0 divide-y divide-[var(--taste-line)] border-t taste-hairline lg:col-span-8 lg:border-t-0">
          <div
            v-for="group in skillGroups"
            :key="group.title"
            class="grid gap-2 py-5 first:pt-5 lg:first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6"
          >
            <dt
              class="taste-mono text-[12.5px] transition-opacity duration-150"
              :class="
                normalizedQuery && !groupHasMatch(group.skills)
                  ? 'text-ink-soft/40'
                  : 'text-ink-soft'
              "
            >
              {{ group.title }}
            </dt>
            <dd class="m-0 text-[14.5px] leading-[1.65] text-ink">
              <template v-for="(skill, sIdx) in group.skills" :key="skill">
                <span
                  class="transition-[opacity,color] duration-150"
                  :class="getFilteredSkillClass(skill)"
                >{{ skill }}</span>
                <span
                  v-if="sIdx < group.skills.length - 1"
                  class="transition-opacity duration-150"
                  :class="normalizedQuery ? 'opacity-30' : 'text-ink-soft/65'"
                > · </span>
              </template>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Band 4: Education & Recent Learning (Unified Split Band) -->
    <section
      aria-labelledby="education-heading"
      class="bento-tile px-7 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16"
    >
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-5">
          <h2
            id="education-heading"
            class="m-0 text-[21.2px] font-medium leading-[1.3] tracking-[-0.015em] text-ink"
          >
            Education &amp; learning
          </h2>
          <p class="mt-4 m-0 text-[15px] font-medium leading-[1.45] text-ink">
            Bachelor’s Degree in Mathematical Modeling and Cybersecurity
          </p>
          <p class="mt-1.5 m-0 taste-mono taste-tabular text-[12.5px] text-ink-soft">
            Chernihiv Polytechnic National University · 2017–2021
          </p>
        </div>

        <ul class="m-0 divide-y divide-[var(--taste-line)] border-t taste-hairline p-0 list-none lg:col-span-7 lg:border-t-0">
          <li
            v-for="course in recentCourses"
            :key="course.title"
            class="py-5 first:pt-5 lg:first:pt-0 last:pb-0"
          >
            <a
              :href="course.certificateUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="taste-focus group flex min-h-[44px] items-start justify-between gap-4 text-ink transition-opacity duration-150 hover:opacity-75"
            >
              <span>
                <span class="block text-[15px] font-medium leading-[1.4] tracking-[-0.01em] text-ink">{{ course.title }}</span>
                <span class="mt-1 block taste-mono taste-tabular text-[12px] text-ink-soft">{{ course.author }} · {{ course.date }}</span>
              </span>
              <ArrowUpRightIcon class="mt-0.5 h-4 w-4 shrink-0 text-ink-soft transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, type ComponentPublicInstance } from 'vue'
import {
  ArrowDownTrayIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
} from '@heroicons/vue/24/outline'
import UiButton from '~/components/ui/UiButton.vue'
import { useDuration } from '~/composables/useDuration'

interface WorkRole {
  id: string
  title: string
  company: string
  years: string
  startDate: string
  endDate?: string | null
  duration: string
  description: string
  achievements: readonly string[]
  technologies: readonly string[]
  note: string
}

const { experienceYears } = useAppConfig()

const activeRole = ref(0)
const showAllRoles = ref(false)
const hoveredSpanRole = ref<number | null>(null)
const transitionDir = ref<'down' | 'up'>('down')
const lastNavWasKeyboard = ref(false)

// Hydration-safe reference date: matches SSR payload on hydrate, then refreshes to live client date on mount
const hydratedNowIso = useState('about-career-now', () => new Date().toISOString())
const now = ref<Date>(new Date(hydratedNowIso.value))

const workExperience: readonly WorkRole[] = [
  {
    id: 'paybis',
    title: 'Middle Frontend Developer',
    company: 'Paybis',
    years: '2025 — Now',
    startDate: '2025-09-01',
    endDate: null,
    duration: useDuration('2025-09-01'),
    description: '',
    achievements: [
      'Owned frontend delivery of a Cross-product Terms and Consent Framework across the Paybis website and Paybis Widget, supporting MiCA authorisation and DORA/GDPR readiness.',
      'Reworked Paybis Widget architecture, bundle-chunking, and tooling: 25 ms median connection latency, 2.5× faster FCP, and 65% shorter frontend CI runs.',
      'Researched and built a minimal-click, redirect-free Apple Pay proof of concept that now informs cross-product payment architecture.',
      'Introduced Playwright end-to-end testing for the Paybis Widget, from technical evaluation and test-suite design through CI/CD integration.',
    ],
    technologies: ['Vue 3', 'Pinia', 'Vue Router', 'Vuex', 'Nuxt', 'SCSS', 'Tailwind CSS', 'Playwright'],
    note: '',
  },
  {
    id: 'leverx',
    title: 'Middle Software Engineer (Web & Mobile)',
    company: 'LeverX, Kyiv',
    years: '2021 — 2024',
    startDate: '2021-10-01',
    endDate: '2024-12-01',
    duration: 'Oct 2021 — Dec 2024 (3 years, 2 months)',
    description: '',
    achievements: [
      'Built an offline-first IndexedDB proof of concept that kept core workflows running during network outages and shaped long-term client architecture.',
      'Cut rendering time by 50% on heavy data-visualization components alongside design and product.',
      'Standardized core table architecture to remove rendering bottlenecks and share patterns across product areas.',
      'Migrated builds from Webpack to Vite (−60% build time) and upgraded production codebases from Vue 2 to Vue 3.',
      'Implemented client-side filtering and pagination over locally cached datasets.',
    ],
    technologies: ['React', 'Redux', 'SCSS', 'Material UI', 'Vue 2', 'Vuex', 'Vue 3', 'TypeScript', 'Pinia', 'Nuxt 3', 'REST APIs', 'CI/CD', 'GitHub Actions', 'AWS', 'Azure DevOps'],
    note: 'Client projects completed under confidentiality agreements.',
  },
  {
    id: 'chernihivoblenergo',
    title: 'Software Engineer',
    company: 'PJSC Chernihivoblenergo',
    years: '2018 — 2021',
    startDate: '2018-12-01',
    endDate: '2021-09-01',
    duration: 'Dec 2018 — Sep 2021 (2 years, 9 months)',
    description: 'Built an internal web platform for HR management, asset inventory, and service coordination at a regional electrical distribution company.',
    achievements: [],
    technologies: ['Laravel', 'Vue 2', 'PostgreSQL', 'MySQL'],
    note: '',
  },
  {
    id: 'freelance',
    title: 'Web Developer',
    company: 'Freelance',
    years: '2017 — 2018',
    startDate: '2017-01-01',
    endDate: '2018-08-31',
    duration: 'Jan 2017 — Aug 2018 (1 year, 8 months)',
    description: 'Built responsive frontends for client websites with a focus on usability and clean markup.',
    achievements: [],
    technologies: ['HTML / CSS', 'JavaScript', 'jQuery', 'Vue 2'],
    note: '',
  },
] as const

const currentRole = computed(() => workExperience[activeRole.value] ?? workExperience[0]!)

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

// Gliding active rail measurement
const tablistRef = ref<HTMLElement | null>(null)
const tabRefs = ref<(HTMLButtonElement | null)[]>([])
const railTop = ref(0)
const railHeight = ref(0)
const railReady = ref(false)

function setTabRef(el: Element | ComponentPublicInstance | null, index: number) {
  tabRefs.value[index] = el instanceof HTMLButtonElement ? el : null
}

function measureRail() {
  const btn = tabRefs.value[activeRole.value]
  if (!btn) return
  railTop.value = btn.offsetTop
  railHeight.value = btn.offsetHeight
}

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
  tabRefs.value[nextIndex]?.focus()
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

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  now.value = new Date()

  nextTick(() => {
    measureRail()
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        railReady.value = true
      })
    })
  })

  if (typeof ResizeObserver !== 'undefined' && tablistRef.value) {
    resizeObserver = new ResizeObserver(() => {
      if (!showAllRoles.value) measureRail()
    })
    resizeObserver.observe(tablistRef.value)
  }
})

onUnmounted(() => {
  if (morphFallbackTimer) clearTimeout(morphFallbackTimer)
  resizeObserver?.disconnect()
})

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['TypeScript', 'JavaScript (ES6+)', 'React', 'Vue 2/3', 'Nuxt', 'Next.js', 'TanStack Start / Query / Router', 'Pinia', 'Redux Toolkit', 'Zustand', 'Tailwind CSS', 'SCSS', 'Shadcn/UI', 'Material UI'],
  },
  {
    title: 'Backend & data',
    skills: ['Node.js', 'Bun', 'Hono', 'Express', 'NestJS', 'PHP / Laravel', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL', 'SQLite', 'IndexedDB', 'Redis'],
  },
  {
    title: 'Infrastructure',
    skills: ['Cloudflare Workers / D1 / R2 / KV', 'AWS EC2 / S3', 'Docker', 'Nginx', 'Linux', 'Vercel', 'Netlify', 'GitHub Actions'],
  },
  {
    title: 'Testing & tools',
    skills: ['Playwright', 'Vite', 'Webpack', 'Jest', 'Figma', 'JetBrains IDEs', 'Postman', 'TablePlus'],
  },
  {
    title: 'AI workflows',
    skills: ['Claude', 'ChatGPT', 'Ollama', 'OpenRouter', 'AI-assisted engineering workflows'],
  },
] as const

// Technical range whisper-quiet hairline filter
const stackQuery = ref('')
const filterInputRef = ref<HTMLInputElement | null>(null)
const normalizedQuery = computed(() => stackQuery.value.trim().toLowerCase())

const totalSkillsCount = computed(() =>
  skillGroups.reduce((acc, g) => acc + g.skills.length, 0),
)

const matchCount = computed(() => {
  if (!normalizedQuery.value) return totalSkillsCount.value
  let count = 0
  for (const group of skillGroups) {
    for (const skill of group.skills) {
      if (skill.toLowerCase().includes(normalizedQuery.value)) count += 1
    }
  }
  return count
})

function groupHasMatch(skills: readonly string[]): boolean {
  if (!normalizedQuery.value) return true
  return skills.some((s) => s.toLowerCase().includes(normalizedQuery.value))
}

function getFilteredSkillClass(skill: string): string {
  if (!normalizedQuery.value) return ''
  return skill.toLowerCase().includes(normalizedQuery.value)
    ? 'text-accent font-medium'
    : 'opacity-25'
}

function clearFilterAndBlur() {
  stackQuery.value = ''
  filterInputRef.value?.blur()
}

const recentCourses = [
  { title: 'Bare Metal JavaScript: The JavaScript Virtual Machine', author: 'Miško Hevery, Frontend Masters', date: 'Aug 2025', certificateUrl: 'https://static.frontendmasters.com/ud/c/bae1a70cbd/svRMuXHpHA/javascript-cpu-vm.pdf' },
  { title: 'The Last Algorithms Course You’ll Need', author: 'Michael Paulson, Frontend Masters', date: 'Aug 2025', certificateUrl: 'https://static.frontendmasters.com/ud/c/bae1a70cbd/aPVwjxMZsP/algorithms.pdf' },
  { title: 'Animations on the Web', author: 'Emil Kowalski', date: 'Feb 2025', certificateUrl: 'https://animations.dev/certificate/c1c416ee-96cf-4e70-9269-78e3b4404e68' },
] as const
</script>

<style scoped>
/* Experience toggle & span bar */
.exp-toggle-btn {
  transition:
    background-color 150ms ease-out,
    color 150ms ease-out,
    transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}

.exp-toggle-btn:active {
  transform: scale(0.96);
}

.exp-chevron {
  transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
}

.exp-chevron.is-rotated {
  transform: rotate(180deg);
}

.exp-span-bar {
  transition:
    background-color 180ms ease-out,
    transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
}

/* Measured-height morph wrapper */
.exp-height-wrap {
  overflow: hidden;
  transition: height 250ms cubic-bezier(0.23, 1, 0.32, 1);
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
    transform 220ms cubic-bezier(0.23, 1, 0.32, 1),
    height 220ms cubic-bezier(0.23, 1, 0.32, 1),
    opacity 160ms ease-out;
}

.exp-role-tab {
  transition:
    background-color 160ms ease-out,
    transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}

.exp-role-tab:active {
  transform: scale(0.99);
}

.exp-role-company {
  transition:
    color 160ms ease-out,
    transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
}

/* Directional role crossfade */
.exp-panel-down-enter-active,
.exp-panel-up-enter-active {
  transition:
    opacity 180ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 180ms cubic-bezier(0.23, 1, 0.32, 1),
    filter 180ms cubic-bezier(0.23, 1, 0.32, 1);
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
  animation: exp-bullet-in 200ms cubic-bezier(0.23, 1, 0.32, 1) both;
  animation-delay: var(--bullet-delay, 0ms);
}

.exp-expanded-row {
  animation: exp-bullet-in 220ms cubic-bezier(0.23, 1, 0.32, 1) both;
  animation-delay: var(--row-delay, 0ms);
}

.stack-clear-btn {
  transition: color 150ms ease-out;
}

@media (hover: hover) and (pointer: fine) {
  .exp-toggle-btn:hover {
    background-color: var(--taste-dark-surface-hover);
    color: var(--taste-ink-dark);
  }

  .exp-span-seg:hover .exp-span-bar {
    transform: scaleY(2);
    background-color: var(--taste-accent-bright);
  }

  .exp-role-tab:not([data-active]):hover {
    background-color: oklch(100% 0 0 / 0.02);
  }

  .exp-role-tab:not([data-active]):hover .exp-role-company {
    color: oklch(96.58% 0.0091 258.34 / 0.85);
    transform: translateX(2px);
  }

  .stack-clear-btn:hover {
    color: var(--taste-ink);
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
  .exp-toggle-btn,
  .exp-chevron,
  .exp-span-bar,
  .stack-clear-btn {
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
