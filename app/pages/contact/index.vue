<template>
  <div class="bento-shell flex w-full flex-1 flex-col gap-2 sm:gap-3">
    <!-- Hero Contact Split -->
    <section aria-labelledby="contact-heading" class="grid flex-1 gap-2 sm:gap-3 lg:grid-cols-12">
      <UiBentoTile
        as="div"
        tone="mesh"
        padding="default"
        class="relative flex flex-col justify-between lg:col-span-5"
      >
        <div class="relative z-10">
          <UiStatusPill
            tone="glass"
            size="md"
            dot="accent"
            role="status"
            :aria-label="`Availability status: ${profile.availabilityLabel}`"
          >
            {{ profile.availabilityLabel }}
          </UiStatusPill>

          <h1
            id="contact-heading"
            class="mt-7 m-0 text-[29.7px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px]"
          >
            Let’s talk.
            <span class="block font-normal text-ink/62">Hiring, collaborating, or have a question?</span>
          </h1>
        </div>

        <p class="relative z-10 mt-8 m-0 font-mono text-[12.5px] text-ink/75">
          Email or Telegram is the fastest way to reach me.
        </p>
      </UiBentoTile>

      <UiBentoTile
        as="div"
        tone="paper"
        padding="default"
        class="flex flex-col justify-between lg:col-span-7"
      >
        <div class="divide-y divide-line">
          <!-- Primary email row + copy action -->
          <div class="flex flex-wrap items-center justify-between gap-4 pb-6">
            <a
              :href="`mailto:${profile.email}`"
              class="taste-focus group min-w-0 transition-opacity duration-150 hover:opacity-75"
            >
              <span class="font-mono block text-[12px] text-ink-soft">Email</span>
              <span class="mt-1.5 block break-words text-[clamp(1.1rem,1.9vw,1.45rem)] font-medium tracking-[-0.02em] text-ink">
                {{ profile.email }}
              </span>
            </a>

            <div class="flex items-center gap-2">
              <UiButton variant="ghost" size="sm" mono @click="copyEmail">
                {{ copied ? 'Copied' : 'Copy' }}
              </UiButton>
              <UiButton :href="`mailto:${profile.email}`" variant="primary">
                <span>Write</span>
                <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
              </UiButton>
            </div>
          </div>

          <div class="grid gap-6 pt-6 sm:grid-cols-3">
            <template v-for="channel in contactChannels" :key="channel.label">
              <a
                v-if="channel.href"
                :href="channel.href"
                :target="channel.external ? '_blank' : undefined"
                :rel="channel.external ? 'noopener noreferrer' : undefined"
                class="taste-focus group block transition-opacity duration-150 hover:opacity-75"
              >
                <span class="font-mono block text-[12px] text-ink-soft">{{ channel.label }}</span>
                <span class="mt-1.5 block text-[15px] font-medium text-ink">{{ channel.value }}</span>
              </a>
              <div v-else>
                <span class="font-mono block text-[12px] text-ink-soft">{{ channel.label }}</span>
                <span class="mt-1.5 block text-[15px] font-medium text-ink">{{ channel.value }}</span>
              </div>
            </template>
          </div>
        </div>

        <div class="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
          <span class="font-mono text-[12.5px] text-ink-soft">Need a printable overview?</span>
          <UiButton :href="profile.resumePath" variant="ghost">
            <ArrowDownTrayIcon class="h-4 w-4" aria-hidden="true" />
            Download résumé
          </UiButton>
        </div>
      </UiBentoTile>
    </section>

    <!-- Work Worth Discussing: Open 2-Column Dark Band -->
    <UiSplitBand
      tone="dark"
      padding="editorial"
      ratio="4-8"
      heading-id="contact-work-heading"
      class="flex flex-1 items-center"
    >
      <template #aside>
        <h2
          id="contact-work-heading"
          class="m-0 text-[27.5px] font-normal leading-[1.15] tracking-[-0.02em] text-ink-dark"
        >
          Work worth discussing
        </h2>
      </template>

      <div class="grid gap-8 sm:grid-cols-2 lg:gap-12">
        <div
          v-for="(column, index) in workColumns"
          :key="column.title"
          :class="index === 1 ? 'sm:border-l sm:border-dark-line sm:pl-8 lg:pl-12' : ''"
        >
          <h3 class="m-0 text-[16px] font-medium text-ink-dark">{{ column.title }}</h3>
          <UiBulletList :items="column.items" tone="dark" class="mt-4" />
        </div>
      </div>
    </UiSplitBand>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { ArrowDownTrayIcon, ArrowRightIcon } from '@heroicons/vue/24/outline'
import { contactChannels, workColumns } from '~/data/contact'
import { profile } from '~/data/profile'

usePageSeo({
  title: 'Contact',
  description: `Get in touch with ${profile.name} via email, Telegram, or LinkedIn for senior frontend roles, architecture work, or product collaboration.`,
  path: '/contact',
})

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | null = null

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>
