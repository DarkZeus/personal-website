<template>
  <UiSplitBand
    tone="paper"
    padding="editorial"
    ratio="4-8"
    heading-id="skills-heading"
    class="lg:py-20"
  >
    <template #aside>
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
        <div class="flex items-center gap-2 border-b border-line pb-1.5 transition-colors duration-150 focus-within:border-accent">
          <MagnifyingGlassIcon class="h-3.5 w-3.5 shrink-0 text-ink-soft" aria-hidden="true" />
          <input
            id="about-stack-filter"
            ref="filterInputRef"
            v-model="stackQuery"
            type="text"
            autocomplete="off"
            spellcheck="false"
            placeholder="Filter tools…"
            class="w-full border-0 bg-transparent p-0 font-mono text-[12.5px] text-ink placeholder:text-ink-soft/60 focus:outline-none"
            @keydown.esc.prevent="clearFilterAndBlur"
          >
          <button
            v-if="normalizedQuery"
            type="button"
            class="stack-clear-btn taste-focus shrink-0 font-mono text-[11px] text-ink-soft"
            @click="stackQuery = ''"
          >
            Clear
          </button>
        </div>
        <p class="mt-2 min-h-[1.25rem] m-0 font-mono tabular-nums text-[11.5px] text-ink-soft">
          <template v-if="normalizedQuery">
            {{ matchCount }} of {{ totalSkillsCount }} tools matched
          </template>
          <template v-else>
            {{ totalSkillsCount }} tools across {{ skillGroups.length }} areas
          </template>
        </p>
      </div>
    </template>

    <dl class="m-0 divide-y divide-line border-t border-line lg:border-t-0">
      <div
        v-for="group in skillGroups"
        :key="group.title"
        class="grid gap-2 py-5 first:pt-5 lg:first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6"
      >
        <dt
          class="font-mono text-[12.5px] transition-opacity duration-150"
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
  </UiSplitBand>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
import { skillGroups } from '~/data/about'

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
</script>

<style scoped>
.stack-clear-btn {
  transition: color 150ms ease-out;
}

@media (hover: hover) and (pointer: fine) {
  .stack-clear-btn:hover {
    color: var(--color-ink);
  }
}

@media (prefers-reduced-motion: reduce) {
  .stack-clear-btn {
    transition: none;
  }
}
</style>
