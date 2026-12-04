<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <!-- Band 1: Intro -->
    <UiPageHeader
      title="Gear."
      subtitle="Machines, desk hardware, and daily software."
    />

    <!-- Band 2: Compute (Dark Band) -->
    <UiSplitBand
      tone="dark"
      ratio="5-7"
      :heading="primaryLaptop.name"
      :subtitle="primaryLaptop.summary"
      heading-id="compute-heading"
    >
      <h3 class="m-0 text-[15px] font-medium text-ink-dark">{{ workstationTitle }}</h3>
      <dl class="mt-4 m-0 grid gap-x-8 gap-y-3 border-t border-dark-line pt-5 sm:grid-cols-2">
        <div
          v-for="part in workstationParts"
          :key="`${part.label}-${part.value}`"
          class="flex items-baseline justify-between gap-3 text-[13.5px]"
        >
          <dt class="taste-mono text-[12px] text-dark-muted">{{ part.label }}</dt>
          <dd class="m-0 text-right text-ink-dark">{{ part.value }}</dd>
        </div>
      </dl>
    </UiSplitBand>

    <!-- Band 3: Desk Hardware (Clean Hairline Ledger) -->
    <UiSplitBand
      tone="paper"
      ratio="4-8"
      heading="Desk & peripherals"
      heading-id="desk-heading"
    >
      <dl class="m-0 divide-y divide-line border-t border-line lg:border-t-0">
        <div
          v-for="row in deskRows"
          :key="row.category"
          class="grid gap-2 py-5 first:pt-5 last:pb-0 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-6 lg:first:pt-0"
        >
          <dt class="taste-mono text-[12.5px] text-ink-soft">{{ row.category }}</dt>
          <dd class="m-0 text-[14.5px] leading-[1.6] text-ink">
            <span class="font-medium">{{ row.primary }}</span>
            <span v-if="row.secondary" class="text-ink-soft"> · {{ row.secondary }}</span>
          </dd>
        </div>
      </dl>
    </UiSplitBand>

    <!-- Band 4: Daily Software -->
    <UiSplitBand
      tone="surface"
      ratio="4-8"
      heading="Daily software"
      heading-id="software-heading"
    >
      <dl class="m-0 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <div v-for="tool in software" :key="tool.role" class="border-t border-line pt-3">
          <dt class="taste-mono text-[11.5px] text-ink-soft">{{ tool.role }}</dt>
          <dd class="mt-1 m-0 text-[15px] font-medium text-ink">{{ tool.name }}</dd>
        </div>
      </dl>
    </UiSplitBand>
  </div>
</template>

<script setup lang="ts">
import {
  deskRows,
  primaryLaptop,
  software,
  workstationParts,
  workstationTitle,
} from '~/data/gear'

usePageSeo({
  title: 'Gear',
  description: 'Machines, desk hardware, peripherals, and daily software used by Serhii Resnianskyi.',
  path: '/gear',
})
</script>
