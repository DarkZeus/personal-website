<template>
  <!-- Fixed-height outer sticky rail so scrolling never causes vertical layout shift -->
  <header
    ref="headerRef"
    data-site-chrome
    class="pointer-events-none sticky top-0 z-50 h-[72px] sm:h-[76px]"
    :class="{ 'is-docked': isDocked }"
  >
    <div class="dock-shell relative h-full w-full">
      <!-- Opaque surface morph: solid bg-ground full bar -> solid bg-paper 80vw pill -->
      <div
        aria-hidden="true"
        class="dock-surface pointer-events-none absolute inset-0"
      />

      <div class="bento-shell relative flex h-full items-center">
        <!-- Constant-height container-query rail: zero layout thrash on scroll -->
        <div class="dock-frame relative flex h-[54px] w-full items-center sm:h-[56px]">
          <!-- Crisp pill border & shadow that settles onto the morphed surface -->
          <div
            aria-hidden="true"
            class="dock-pill-chrome pointer-events-none absolute inset-y-0 left-1/2 rounded-full border border-line"
          />

          <nav aria-label="Primary navigation" class="relative z-10 flex w-full items-center justify-between gap-4">
            <NuxtLink
              to="/"
              class="dock-brand taste-focus pointer-events-auto inline-flex shrink-0 items-center gap-2.5 rounded-full text-[15px] font-medium tracking-[-0.02em] text-ink"
            >
              <span
                class="bento-mesh grid h-6 w-6 place-items-center rounded-[7px] text-[10px] font-medium tracking-[-0.03em] text-ink"
                aria-hidden="true"
              >
                <span class="relative z-10">{{ profile.shortMark }}</span>
              </span>
              <span>{{ profile.name }}</span>
            </NuxtLink>

            <!-- Hairline bridge on wide viewports (clips symmetrically with brand & links) -->
            <span
              class="dock-bridge hidden h-px flex-1 bg-line md:block"
              aria-hidden="true"
            />

            <!-- Desktop links & mobile trigger -->
            <div class="dock-actions pointer-events-auto flex shrink-0 items-center">
              <div class="hidden items-center gap-4 sm:flex">
                <NuxtLink
                  v-for="item in primaryNav"
                  :key="item.path"
                  :to="item.path"
                  :aria-current="isActive(item.path) ? 'page' : undefined"
                  class="nav-link taste-focus relative inline-flex min-h-[40px] items-center px-1.5 text-[14px] font-normal leading-[1.4] tracking-[-0.01em]"
                  :class="isActive(item.path)
                    ? 'is-active text-ink underline underline-offset-[5px] decoration-accent'
                    : 'text-ink-soft'"
                >
                  {{ item.label }}
                </NuxtLink>
              </div>

              <UiButton
                variant="ghost"
                size="sm"
                mono
                class="min-h-[40px] min-w-[44px] shrink-0 text-ink sm:hidden"
                :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
                :aria-expanded="isMenuOpen"
                aria-controls="mobile-navigation"
                @click="isMenuOpen = !isMenuOpen"
              >
                {{ isMenuOpen ? 'Close' : 'Menu' }}
              </UiButton>
            </div>
          </nav>

          <!-- Mobile menu sheet anchored directly beneath the pill -->
          <Transition name="mobile-sheet">
            <div
              v-if="isMenuOpen"
              id="mobile-navigation"
              class="dock-mobile-sheet pointer-events-auto absolute inset-x-0 top-[calc(100%+8px)] mx-auto rounded-[22px] border border-line bg-paper p-3 sm:hidden"
              :class="isDocked ? 'dock-mobile-sheet-docked' : 'w-full'"
            >
              <div class="grid gap-1">
                <NuxtLink
                  v-for="item in primaryNav"
                  :key="item.path"
                  :to="item.path"
                  :aria-current="isActive(item.path) ? 'page' : undefined"
                  class="nav-sheet-item taste-focus flex min-h-[44px] items-center justify-between rounded-[14px] px-4 py-2.5 text-[14.5px] font-normal tracking-[-0.01em]"
                  :class="isActive(item.path) ? 'bg-surface text-ink' : 'text-ink-soft'"
                  @click="isMenuOpen = false"
                >
                  <span>{{ item.label }}</span>
                  <span v-if="isActive(item.path)" class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { primaryNav } from '~/data/navigation'
import { profile } from '~/data/profile'

const headerRef = ref<HTMLElement | null>(null)
const isMenuOpen = ref(false)
const isDocked = ref(false)
const route = useRoute()

// Hysteresis around 40px prevents trackpad micro-bounce flicker
const DOCK_ENTER_Y = 40
const DOCK_EXIT_Y = 30

function updateScroll() {
  const y = window.scrollY
  if (!isDocked.value && y > DOCK_ENTER_Y) {
    isDocked.value = true
  } else if (isDocked.value && y < DOCK_EXIT_Y) {
    isDocked.value = false
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    isMenuOpen.value = false
  }
}

function handlePointerDown(event: PointerEvent) {
  if (!isMenuOpen.value || !headerRef.value) return
  if (!headerRef.value.contains(event.target as Node)) {
    isMenuOpen.value = false
  }
}

watch(() => route.fullPath, () => {
  isMenuOpen.value = false
  if (import.meta.client) {
    isDocked.value = window.scrollY > DOCK_ENTER_Y
  }
})

onMounted(() => {
  isDocked.value = window.scrollY > DOCK_ENTER_Y
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('pointerdown', handlePointerDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScroll)
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('pointerdown', handlePointerDown)
})

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>

<style scoped>
/* Full-viewport container for the opaque bg-ground -> bg-paper clip-path morph */
.dock-shell {
  container-type: inline-size;
  --pill-w: calc(100cqi - 36px);
  --pill-y: 9px;
  --pill-x: calc((100cqi - var(--pill-w)) / 2);
}

@media (min-width: 640px) {
  .dock-shell {
    --pill-w: calc(100cqi - 60px);
    --pill-y: 10px;
  }
}

@media (min-width: 1024px) {
  .dock-shell {
    --pill-w: min(80cqi, 1180px, calc(100cqi - 80px));
    --pill-y: 10px;
  }
}

/* Inner bento-aligned rail using the exact same docked pill width */
.dock-frame {
  container-type: inline-size;
  --dock-w: calc(100cqi - 20px);
  --dock-pad-x: 16px;
  --dock-shift: calc((100cqi - var(--dock-w)) / 2 + var(--dock-pad-x));
}

@media (min-width: 640px) {
  .dock-frame {
    --dock-w: calc(100cqi - 36px);
    --dock-pad-x: 20px;
  }
}

@media (min-width: 1024px) {
  .dock-frame {
    --dock-w: min(80vw, 1180px, calc(100cqi - 48px));
    --dock-pad-x: 22px;
  }
}

/* Opaque surface: always 100% solid (bg-ground at top -> bg-paper pill when docked) */
.dock-surface {
  background-color: var(--color-ground);
  clip-path: inset(0px 0px 0px 0px round 0px);
  transition:
    clip-path 260ms var(--ease-in-out),
    background-color 260ms var(--ease-in-out);
}

.is-docked .dock-surface {
  background-color: var(--color-paper);
  clip-path: inset(var(--pill-y) var(--pill-x) var(--pill-y) var(--pill-x) round 999px);
}

/* Pill border & shadow (unclipped, fades in as the surface reaches pill shape) */
.dock-pill-chrome {
  width: var(--dock-w);
  opacity: 0;
  transform: translate3d(-50%, 0, 0);
  box-shadow:
    0 10px 28px -10px oklch(21.46% 0.0361 259.68 / 0.14),
    0 2px 8px -2px oklch(21.46% 0.0361 259.68 / 0.06);
  transition: opacity 120ms var(--ease-snappy);
}

.is-docked .dock-pill-chrome {
  opacity: 1;
  transition: opacity 180ms var(--ease-snappy) 80ms;
}

/* Brand, nav actions, and hairline bridge move in lockstep with the clip-path morph */
.dock-brand {
  transform: translate3d(0, 0, 0);
  transition:
    transform 260ms var(--ease-in-out),
    opacity 150ms ease;
}

.dock-actions {
  transform: translate3d(0, 0, 0);
  transition: transform 260ms var(--ease-in-out);
}

.dock-bridge {
  clip-path: inset(0 0 0 0);
  transition: clip-path 260ms var(--ease-in-out);
}

.is-docked .dock-brand {
  transform: translate3d(var(--dock-shift), 0, 0);
}

.is-docked .dock-actions {
  transform: translate3d(calc(var(--dock-shift) * -1), 0, 0);
}

.is-docked .dock-bridge {
  clip-path: inset(0 var(--dock-shift) 0 var(--dock-shift));
}

/* Tactile press feedback + pointer-gated hover states */
.nav-link {
  transition:
    color 150ms ease,
    transform 140ms var(--ease-snappy);
}

.nav-link:active {
  transform: scale(0.98);
}

.nav-sheet-item {
  transition:
    background-color 150ms ease,
    color 150ms ease,
    transform 140ms var(--ease-snappy);
}

.nav-sheet-item:active {
  transform: scale(0.98);
}

@media (hover: hover) and (pointer: fine) {
  .dock-brand:hover {
    opacity: 0.75;
  }

  .nav-link:hover {
    color: var(--color-ink);
    text-decoration-line: underline;
    text-underline-offset: 5px;
    text-decoration-color: var(--color-ink);
  }

  .nav-link.is-active:hover {
    text-decoration-color: var(--color-accent);
  }

  .nav-sheet-item:hover {
    background-color: var(--color-surface);
    color: var(--color-ink);
  }
}

/* Mobile sheet: anchored directly below pill, scaled from top-right Menu trigger */
.dock-mobile-sheet {
  transform-origin: top right;
  box-shadow:
    0 12px 32px -10px oklch(21.46% 0.0361 259.68 / 0.16),
    0 2px 8px -2px oklch(21.46% 0.0361 259.68 / 0.06);
}

.dock-mobile-sheet-docked {
  width: var(--dock-w);
}

.mobile-sheet-enter-active,
.mobile-sheet-leave-active {
  transition:
    opacity 180ms var(--ease-snappy),
    transform 180ms var(--ease-snappy);
}

.mobile-sheet-enter-from,
.mobile-sheet-leave-to {
  opacity: 0;
  transform: translate3d(0, -6px, 0) scale(0.97);
}

/* Reduced motion: drop movement, preserve gentle color & opacity crossfades */
@media (prefers-reduced-motion: reduce) {
  .dock-surface,
  .is-docked .dock-surface {
    clip-path: none;
    transition: background-color 150ms ease;
  }

  .dock-pill-chrome,
  .is-docked .dock-pill-chrome {
    width: 100%;
    border-radius: 0;
    border-inline: 0;
    border-top: 0;
    box-shadow: none;
    transition: opacity 150ms ease;
  }

  .dock-brand,
  .is-docked .dock-brand {
    transform: none;
    transition: opacity 150ms ease;
  }

  .dock-actions,
  .is-docked .dock-actions {
    transform: none;
    transition: none;
  }

  .dock-bridge,
  .is-docked .dock-bridge {
    clip-path: none;
    transition: none;
  }

  .nav-link:active,
  .nav-sheet-item:active {
    transform: none;
  }

  .mobile-sheet-enter-active,
  .mobile-sheet-leave-active {
    transition: opacity 150ms ease;
  }

  .mobile-sheet-enter-from,
  .mobile-sheet-leave-to {
    transform: none;
  }
}
</style>
