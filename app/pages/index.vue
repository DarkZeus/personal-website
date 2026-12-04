<template>
  <PageShell main-class="space-y-20 sm:space-y-24">
    <template #nav>
      <ActionLink
        v-for="item in navItems"
        :key="item.label"
        :href="item.href"
        :new-tab="item.newTab"
        class="font-medium"
      >
        {{ item.label }}
      </ActionLink>
    </template>

    <template #header>
      <header class="mb-20 sm:mb-24">
        <h1
          class="text-[clamp(1.625rem,3vw,2rem)] leading-[1.12] font-medium tracking-[-0.025em] text-ink"
        >
          {{ profile.name }}
        </h1>

        <p class="mt-4 max-w-[36.5rem] text-base leading-[1.6] text-ink-secondary">
          <span class="font-medium text-ink">Software engineer</span> —
          {{ experienceYears }} shipping fast web interfaces and full-stack systems across React,
          Vue, and TypeScript. Based in {{ profile.location }} — open to full-time remote or hybrid
          roles.
        </p>

        <ul data-print-hide class="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-[1.5]">
          <li>
            <ActionLink :href="profile.resumePath" new-tab class="font-medium">
              Open CV (PDF)
            </ActionLink>
          </li>
          <li>
            <ActionLink :href="`mailto:${profile.email}`">
              {{ profile.email }}
            </ActionLink>
          </li>
          <li v-for="social in headerSocials" :key="social.label">
            <ActionLink :href="social.url" external>
              {{ social.label }}
            </ActionLink>
          </li>
        </ul>
      </header>
    </template>

    <!-- Experience -->
    <SectionBlock id="experience" title="Experience">
      <ol class="space-y-10">
        <DatumRow
          v-for="role in experienceRecords"
          :key="role.id"
          :datum="role.period"
          break-inside-avoid
        >
          <h3 class="text-base leading-[1.6] text-ink-secondary">
            <span class="font-medium text-ink">{{ role.company }}</span>
            <template v-if="role.field">
              {{ ' ' }}<span class="text-ink-quiet" aria-hidden="true">—</span>{{ ' '
              }}<span>{{ role.field }}</span>
            </template>
          </h3>

          <p class="mt-0.5 text-sm leading-[1.5] text-ink-meta">
            <span>{{ role.role }}</span>
            <template v-if="resolveRoleDuration(role)">
              {{ ' ' }}<span class="text-ink-quiet" aria-hidden="true">·</span>{{ ' '
              }}<span class="tabular-nums">{{ resolveRoleDuration(role) }}</span>
            </template>
          </p>

          <template v-if="!role.compact">
            <ul v-if="role.achievements.length" class="mt-3 space-y-2">
              <li
                v-for="achievement in role.achievements"
                :key="achievement"
                class="flex gap-2.5 text-base leading-[1.6] text-ink-secondary"
              >
                <span class="text-ink-quiet select-none" aria-hidden="true">—</span>
                <span class="min-w-0">{{ achievement }}</span>
              </li>
            </ul>

            <p v-if="role.note" class="mt-3 text-sm leading-[1.5] text-ink-meta">
              {{ role.note }}
            </p>

            <p v-if="role.stack?.length" class="mt-2.5 text-sm leading-[1.5] text-ink-meta">
              {{ role.stack.join(', ') }}
            </p>
          </template>

          <p v-else-if="role.summary" class="mt-1.5 text-base leading-[1.6] text-ink-secondary">
            {{ role.summary }}
          </p>
        </DatumRow>
      </ol>
    </SectionBlock>

    <!-- Projects -->
    <SectionBlock id="projects" title="Projects">
      <ul class="space-y-10">
        <DatumRow
          v-for="work in workRecords"
          :key="work.id"
          :datum="work.status"
          break-inside-avoid
        >
          <h3 class="text-base leading-[1.6] text-ink-secondary">
            <ProjectPreviewTrigger
              :name="work.name"
              :href="work.links[0]?.href"
              :preview="work.preview"
            />{{ ' ' }}<span class="text-ink-quiet" aria-hidden="true">—</span>{{ ' '
            }}<span>{{ work.tagline }}</span>
          </h3>

          <p class="mt-1.5 text-base leading-[1.6] text-ink-secondary">
            {{ work.summary }}
          </p>

          <ul
            v-if="work.links.length"
            class="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm leading-[1.5]"
          >
            <li v-for="link in work.links" :key="link.label">
              <ActionLink :to="link.to" :href="link.href" :external="Boolean(link.href)">
                {{ link.label }}
              </ActionLink>
            </li>
          </ul>
        </DatumRow>
      </ul>
    </SectionBlock>

    <!-- Blog -->
    <SectionBlock id="blog" title="Blog">
      <BlogPostList :posts="blogPosts" show-empty />
    </SectionBlock>

    <!-- Background -->
    <SectionBlock id="background" title="Background">
      <div class="space-y-6">
        <DatumRow as="div" :datum="educationRecord.period" break-inside-avoid>
          <h3 class="text-base leading-[1.6] font-medium text-ink">
            {{ educationRecord.degree }}
          </h3>
          <p class="mt-0.5 text-base leading-[1.6] text-ink-secondary">
            {{ educationRecord.institution }}
          </p>
        </DatumRow>

        <DatumRow as="div" datum="Languages" :tabular="false" break-inside-avoid>
          <p class="text-base leading-[1.6] text-ink-secondary">
            <template v-for="(item, index) in languageRecords" :key="item.language">
              <span class="font-medium text-ink">{{ item.language }}</span>
              <span> ({{ item.proficiency }})</span>
              <template v-if="index < languageRecords.length - 1">
                {{ ' ' }}<span class="text-ink-quiet" aria-hidden="true">·</span>{{ ' ' }}
              </template>
            </template>
          </p>
        </DatumRow>
      </div>
    </SectionBlock>

    <!-- Contact -->
    <SectionBlock id="contact" title="Contact">
      <ul class="space-y-5">
        <!-- Email with quiet inline copy control -->
        <DatumRow
          datum="Email"
          content-class="mt-0.5 flex flex-wrap items-baseline gap-x-4 gap-y-1"
        >
          <ActionLink
            :href="`mailto:${profile.email}`"
            class="text-base leading-[1.6] font-medium break-all sm:break-normal"
          >
            {{ profile.email }}
          </ActionLink>

          <button
            type="button"
            data-print-hide
            class="monolith-link focus-ring inline-grid text-left text-sm leading-[1.5] text-ink-meta transition-colors hover:text-ink"
            @click="copyEmail"
          >
            <span
              class="col-start-1 row-start-1"
              :class="copied ? 'invisible' : undefined"
              :aria-hidden="copied || undefined"
            >
              Copy
            </span>
            <span
              class="col-start-1 row-start-1"
              :class="copied ? undefined : 'invisible'"
              :aria-hidden="!copied || undefined"
            >
              Copied
            </span>
          </button>

          <span class="sr-only" aria-live="polite">
            {{ copied ? 'Email copied to clipboard' : '' }}
          </span>
        </DatumRow>

        <!-- Remaining contact channels -->
        <DatumRow
          v-for="channel in contactChannels"
          :key="channel.label"
          :datum="channel.label"
          class="relative"
          content-class="mt-0.5"
        >
          <ActionLink
            :to="channel.to"
            :href="channel.href"
            :download="channel.download"
            :external="channel.external"
            class="text-base leading-[1.6] font-medium after:absolute after:inset-0"
          >
            {{ channel.value }}
          </ActionLink>
        </DatumRow>
      </ul>
    </SectionBlock>
  </PageShell>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

import {
  educationRecord,
  experienceRecords,
  languageRecords,
  workRecords,
  type ExperienceRecord,
} from '~/data/portfolio'
import { profile, socials } from '~/data/profile'
import { formatDurationSince } from '~/utils/date'

interface NavItem {
  readonly label: string
  readonly href: string
  readonly newTab?: boolean
}

interface ContactChannel {
  readonly label: string
  readonly value: string
  readonly href?: string
  readonly to?: string
  readonly download?: boolean
  readonly external?: boolean
}

const experienceYears = useAppConfig().experienceYears

usePageSeo({
  description: `${profile.name} — software engineer (${experienceYears}) building fast web interfaces, frontend architecture, and full-stack tools in React, Vue, and TypeScript.`,
  path: '/',
})

const blogPosts = await useBlogPosts('home-blog-posts')

const navItems: readonly NavItem[] = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
  { label: 'CV (PDF)', href: profile.resumePath, newTab: true },
] as const

const headerSocials = [socials.github, socials.linkedin, socials.telegram] as const

const contactChannels: readonly ContactChannel[] = [
  {
    label: 'CV',
    value: 'Download CV (PDF)',
    href: profile.resumePath,
    download: true,
  },
  {
    label: socials.telegram.label,
    value: socials.telegram.handle,
    href: socials.telegram.url,
    external: true,
  },
  {
    label: socials.linkedin.label,
    value: socials.linkedin.handle,
    href: socials.linkedin.url,
    external: true,
  },
  {
    label: socials.github.label,
    value: socials.github.handle,
    href: socials.github.url,
    external: true,
  },
  {
    label: socials.x.label,
    value: socials.x.handle,
    href: socials.x.url,
    external: true,
  },
  {
    label: 'Digital card',
    value: 'fuad.work/card',
    to: '/card',
  },
] as const

function resolveRoleDuration(role: ExperienceRecord): string | undefined {
  if (role.startDate) {
    return formatDurationSince(role.startDate)
  }
  return role.durationFallback
}

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | null = null

async function copyEmail() {
  try {
    await navigator.clipboard?.writeText(profile.email)
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
      copyTimer = null
    }, 2000)
  } catch {
    copied.value = false
  }
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>
