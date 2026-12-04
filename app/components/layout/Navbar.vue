<template>
  <header class="sticky top-0 z-50 bg-ground/88 backdrop-blur-md">
    <div class="bento-shell">
      <nav aria-label="Primary navigation" class="flex items-center justify-between gap-4 py-3.5 sm:py-4">
        <NuxtLink
          to="/"
          class="taste-focus inline-flex items-center gap-2.5 rounded-full text-[15px] font-medium tracking-[-0.02em] text-ink transition-opacity duration-150 hover:opacity-75"
        >
          <span
            class="grid h-6 w-6 place-items-center rounded-[7px] text-[10px] font-medium tracking-[-0.03em] text-ink bento-mesh"
            aria-hidden="true"
          >
            <span class="relative z-10">SR</span>
          </span>
          <span>Serhii Resnianskyi</span>
        </NuxtLink>

        <!-- Hairline bridge on wide viewports -->
        <span class="hidden h-px flex-1 bg-[var(--taste-line)] md:block" aria-hidden="true"></span>

        <!-- Desktop links -->
        <div class="hidden items-center gap-4 sm:flex">
          <NuxtLink
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="taste-focus relative inline-flex min-h-[40px] items-center px-1.5 text-[14px] font-normal leading-[1.4] tracking-[-0.01em] text-ink-soft transition-colors duration-150 hover:text-ink hover:underline hover:underline-offset-[5px] hover:decoration-[var(--taste-ink)]"
            active-class="!text-ink underline underline-offset-[5px] decoration-[var(--taste-accent)]"
          >
            {{ item.label }}
          </NuxtLink>
        </div>

        <!-- Mobile menu toggle -->
        <button
          type="button"
          class="taste-focus sm:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full bg-pill px-4 py-2 text-[13.5px] font-medium tracking-[-0.01em] text-ink transition-[background-color,transform] duration-150 hover:bg-pill-hover active:scale-[0.96] motion-reduce:transition-none"
          :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-navigation"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span>{{ isMenuOpen ? 'Close' : 'Menu' }}</span>
        </button>
      </nav>

      <!-- Mobile menu sheet -->
      <div
        v-if="isMenuOpen"
        id="mobile-navigation"
        class="sm:hidden mb-3 rounded-[22px] bg-paper p-3 border taste-hairline"
      >
        <div class="grid gap-1">
          <NuxtLink
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="taste-focus flex min-h-[44px] items-center justify-between rounded-[14px] px-4 py-2.5 text-[14.5px] font-normal tracking-[-0.01em] text-ink-soft transition-colors duration-150 hover:bg-surface hover:text-ink"
            active-class="!bg-surface !text-ink"
            @click="isMenuOpen = false"
          >
            <span>{{ item.label }}</span>
            <span v-if="isActive(item.path)" class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true"></span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const isMenuOpen = ref(false)
const route = useRoute()

watch(() => route.fullPath, () => {
  isMenuOpen.value = false
})

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const menuItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/blog', label: 'Blog' },
  { path: '/gear', label: 'Gear' },
  { path: '/contact', label: 'Contact' },
] as const
</script>
