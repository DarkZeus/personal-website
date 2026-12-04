<template>
  <div class="bento-shell space-y-2 sm:space-y-3">
    <!-- Band 1: Asymmetric Editorial Introduction -->
    <UiBentoTile
      as="section"
      tone="paper"
      padding="editorial"
      aria-labelledby="about-heading"
      class="lg:py-20"
    >
      <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        <div class="lg:col-span-5">
          <h1
            id="about-heading"
            class="m-0 text-[clamp(2.1rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.025em] text-ink"
          >
            About me.
          </h1>
          <p class="mt-3 m-0 font-mono tabular-nums text-[13px] text-ink-soft">
            {{ profile.location }} · {{ experienceYears }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-2.5">
            <UiButton :href="profile.resumePath" variant="primary">
              <template #leading-badge>
                <ArrowDownTrayIcon class="h-3.5 w-3.5" />
              </template>
              Download résumé
            </UiButton>
            <UiButton to="/contact" variant="ghost">Get in touch</UiButton>
          </div>
        </div>

        <div class="lg:col-span-7">
          <p class="m-0 max-w-[44ch] text-[clamp(1.2rem,1.8vw,1.45rem)] font-normal leading-[1.45] tracking-[-0.015em] text-ink">
            I’m a software engineer focused on fast interfaces and durable frontend architecture.
            <span class="text-ink-soft">
              Over the last {{ experienceYears }}, I’ve shipped embedded fintech widgets, data-heavy enterprise apps, and full-stack web tools—working closely with design and product from early prototypes through production.
            </span>
          </p>

          <dl class="mt-10 m-0 grid gap-6 border-t border-line pt-7 sm:grid-cols-3">
            <div>
              <dt class="font-mono text-[11.5px] text-ink-soft">Primary stack</dt>
              <dd class="mt-1.5 m-0 text-[14.5px] font-medium text-ink">React, Vue, TypeScript</dd>
            </div>
            <div>
              <dt class="font-mono text-[11.5px] text-ink-soft">Recent impact</dt>
              <dd class="mt-1.5 m-0 tabular-nums text-[14.5px] font-medium text-ink">2.5× FCP · 25 ms · −65% CI</dd>
            </div>
            <div>
              <dt class="font-mono text-[11.5px] text-ink-soft">Availability</dt>
              <dd class="mt-1.5 m-0 text-[14.5px] font-medium text-ink">Remote or hybrid</dd>
            </div>
          </dl>
        </div>
      </div>
    </UiBentoTile>

    <!-- Band 2: Interactive Career Ledger (Dark Band) -->
    <AboutCareerLedger />

    <!-- Band 3: Technical Range (Editorial Ledger + Hairline Filter) -->
    <AboutTechnicalRange />

    <!-- Band 4: Education & Recent Learning -->
    <UiSplitBand
      tone="surface"
      padding="editorial"
      ratio="5-7"
      heading-id="education-heading"
      class="lg:py-16"
    >
      <template #aside>
        <h2
          id="education-heading"
          class="m-0 text-[21.2px] font-medium leading-[1.3] tracking-[-0.015em] text-ink"
        >
          Education &amp; learning
        </h2>
        <p class="mt-4 m-0 text-[15px] font-medium leading-[1.45] text-ink">
          {{ education.degree }}
        </p>
        <p class="mt-1.5 m-0 font-mono tabular-nums text-[12.5px] text-ink-soft">
          {{ education.institution }} · {{ education.years }}
        </p>
      </template>

      <ul class="m-0 list-none divide-y divide-line border-t border-line p-0 lg:border-t-0">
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
              <span class="block text-[15px] font-medium leading-[1.4] tracking-[-0.01em] text-ink">
                {{ course.title }}
              </span>
              <span class="mt-1 block font-mono tabular-nums text-[12px] text-ink-soft">
                {{ course.author }} · {{ course.date }}
              </span>
            </span>
            <ArrowUpRightIcon
              class="mt-0.5 h-4 w-4 shrink-0 text-ink-soft transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
        </li>
      </ul>
    </UiSplitBand>
  </div>
</template>

<script setup lang="ts">
import { ArrowDownTrayIcon, ArrowUpRightIcon } from '@heroicons/vue/24/outline'
import { education, recentCourses } from '~/data/about'
import { profile } from '~/data/profile'

const { experienceYears } = useAppConfig()

usePageSeo({
  title: 'About',
  description: `Career history, technical range, and education of ${profile.name} (${experienceYears}) — shipping fintech widgets, enterprise frontends, and web tools.`,
  path: '/about',
})
</script>
