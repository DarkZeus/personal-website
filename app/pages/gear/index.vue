<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <!-- Band 1: Intro -->
    <header class="bento-tile p-7 sm:p-10 lg:p-12">
      <h1 class="m-0 max-w-[34ch] text-[29.7px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px]">
        Gear.
        <span class="block font-normal text-ink-soft">Machines, desk hardware, and daily software.</span>
      </h1>
    </header>

    <!-- Band 2: Compute (Dark Band) -->
    <section aria-labelledby="compute-heading" class="bento-tile-dark px-7 py-10 sm:px-12 sm:py-14 lg:px-16">
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-5">
          <h2 id="compute-heading" class="m-0 text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-dark">
            MacBook Air M4 13″
          </h2>
          <p class="mt-2 m-0 text-[14.5px] leading-[1.55] text-dark-muted">
            Main development machine · Apple M4 · 24 GB RAM
          </p>
        </div>

        <div class="lg:col-span-7">
          <h3 class="m-0 text-[15px] font-medium text-ink-dark">NCASE M2 desktop workstation</h3>
          <dl class="mt-4 m-0 grid gap-x-8 gap-y-3 border-t taste-hairline-dark pt-5 sm:grid-cols-2">
            <div v-for="part in workstationParts" :key="`${part.label}-${part.value}`" class="flex items-baseline justify-between gap-3 text-[13.5px]">
              <dt class="taste-mono text-[12px] text-dark-muted">{{ part.label }}</dt>
              <dd class="m-0 text-right text-ink-dark">{{ part.value }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Band 3: Desk Hardware (Clean Hairline Ledger — No Orphan Cards) -->
    <section aria-labelledby="desk-heading" class="bento-tile-paper px-7 py-10 sm:px-12 sm:py-14 lg:px-16">
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-4">
          <h2 id="desk-heading" class="m-0 text-[24px] font-normal leading-[1.2] tracking-[-0.02em] text-ink">
            Desk &amp; peripherals
          </h2>
        </div>

        <dl class="m-0 divide-y divide-[var(--taste-line)] border-t taste-hairline lg:col-span-8 lg:border-t-0">
          <div
            v-for="row in deskRows"
            :key="row.category"
            class="grid gap-2 py-5 first:pt-5 lg:first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-6"
          >
            <dt class="taste-mono text-[12.5px] text-ink-soft">{{ row.category }}</dt>
            <dd class="m-0 text-[14.5px] leading-[1.6] text-ink">
              <span class="font-medium">{{ row.primary }}</span>
              <span v-if="row.secondary" class="text-ink-soft"> · {{ row.secondary }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Band 4: Daily Software -->
    <section aria-labelledby="software-heading" class="bento-tile px-7 py-10 sm:px-12 sm:py-14 lg:px-16">
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-4">
          <h2 id="software-heading" class="m-0 text-[24px] font-normal leading-[1.2] tracking-[-0.02em] text-ink">
            Daily software
          </h2>
        </div>

        <dl class="m-0 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-8">
          <div v-for="tool in software" :key="tool.role" class="border-t taste-hairline pt-3">
            <dt class="taste-mono text-[11.5px] text-ink-soft">{{ tool.role }}</dt>
            <dd class="mt-1 m-0 text-[15px] font-medium text-ink">{{ tool.name }}</dd>
          </div>
        </dl>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const workstationParts = [
  { label: 'CPU', value: 'AMD Ryzen 9700X' },
  { label: 'GPU', value: 'Inno3D RTX 3090' },
  { label: 'Memory', value: 'Corsair DDR5 64 GB' },
  { label: 'Board', value: 'ASUS TUF B650M-Plus' },
  { label: 'Cooling', value: 'Noctua NH-D12L + NF-A12x25' },
  { label: 'Power', value: 'CoolerMaster V SFX 1300W' },
  { label: 'Primary SSD', value: 'Lexar NM790 4 TB' },
  { label: 'Secondary SSD', value: 'Crucial P3 Plus 1 TB' },
] as const

const deskRows = [
  { category: 'Displays', primary: 'Samsung Odyssey OLED G6 (27″, 360 Hz)', secondary: 'Asus TUF Gaming VG27AQ (27″ IPS, 165 Hz)' },
  { category: 'Input', primary: 'Keychron K1 (Gateron Brown)', secondary: 'Leopold FC750RBT · Keychron M6 (8K polling)' },
  { category: 'Audio', primary: 'Steinberg UR22C · AKG K240 Mk.II · Rode NT1', secondary: 'Apple AirPods 4 · KZ ZS10 Pro' },
  { category: 'Desk', primary: 'Ultradesk UPLIFT Black', secondary: 'Electric sit/stand frame' },
] as const

const software = [
  { role: 'IDE & editor', name: 'WebStorm · VS Code' },
  { role: 'Terminal', name: 'Ghostty' },
  { role: 'AI coding', name: 'Claude Code' },
  { role: 'Browsers', name: 'Brave · Chrome' },
  { role: 'Launcher', name: 'Raycast' },
  { role: 'Notes', name: 'Obsidian' },
] as const
</script>
