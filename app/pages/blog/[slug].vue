<template>
  <article
    v-if="post"
    ref="articleRef"
    class="bento-shell space-y-2 sm:space-y-3"
    :class="{ 'is-focus-mode': focusMode }"
  >
    <header ref="headerRef" class="bento-tile blog-post-header p-7 sm:p-10 lg:p-14">
      <div class="mx-auto max-w-[46rem]">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <NuxtLink
            to="/blog"
            class="blog-post-back taste-focus inline-flex min-h-[40px] items-center gap-2 rounded-full bg-pill px-4 py-2 taste-mono text-[12.5px] text-ink active:scale-[0.96]"
          >
            <ArrowLeftIcon class="blog-post-back-arrow h-3.5 w-3.5" aria-hidden="true" />
            Blog
          </NuxtLink>

          <!-- Quiet live typography comfort controls (Text size + Focus mode) -->
          <div class="flex items-center gap-1.5" role="group" aria-label="Reading comfort controls">
            <div class="inline-flex items-center rounded-full border taste-hairline bg-paper/85 p-0.5">
              <button
                v-for="size in textSizes"
                :key="size.id"
                type="button"
                class="blog-post-pill-btn taste-focus inline-flex h-[30px] items-center justify-center rounded-full px-2.5 taste-mono text-[11.5px] active:scale-[0.96]"
                :class="textSize === size.id ? 'bg-pill text-ink' : 'text-ink-soft'"
                :aria-pressed="textSize === size.id"
                :aria-label="size.ariaLabel"
                @click="textSize = size.id"
              >
                {{ size.label }}
              </button>
            </div>

            <button
              type="button"
              class="blog-post-pill-btn taste-focus inline-flex h-[34px] items-center gap-1.5 rounded-full border px-3 taste-mono text-[11.5px] active:scale-[0.96]"
              :class="focusMode ? 'border-transparent bg-accent text-white' : 'taste-hairline bg-paper/85 text-ink-soft'"
              :aria-pressed="focusMode"
              :title="focusMode ? 'Exit focus mode (Esc)' : 'Dim navigation and sidebars while reading'"
              @click="focusMode = !focusMode"
            >
              <EyeIcon class="h-3.5 w-3.5" aria-hidden="true" />
              <span>{{ focusMode ? 'Focus on' : 'Focus' }}</span>
            </button>
          </div>
        </div>

        <div class="blog-post-header-meta">
          <p class="mt-8 m-0 flex flex-wrap items-center gap-x-3 gap-y-1 taste-mono taste-tabular text-[12.5px] text-ink-soft">
            <span class="rounded-full border taste-hairline bg-paper px-2.5 py-0.5 text-ink">{{ post.category }}</span>
            <time :datetime="publishedDateTime">{{ formattedDate }}</time>
          </p>

          <h1 class="mt-4 m-0 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-ink text-balance">
            {{ post.title }}
          </h1>

          <p class="mt-5 m-0 max-w-[60ch] text-[16px] leading-[1.6] tracking-[-0.005em] text-ink-soft text-pretty">
            {{ post.description }}
          </p>
        </div>
      </div>
    </header>

    <!-- Slim floating chapter & progress pill (appears below sticky navbar on scroll with zero layout gap at rest) -->
    <div
      class="blog-post-sticky-wrap pointer-events-none fixed inset-x-0 top-[72px] z-30 flex justify-center px-3"
      :class="{ 'is-shown': showFloatingPill }"
      :aria-hidden="!showFloatingPill"
    >
      <div
        class="flex w-full max-w-[46rem] items-center justify-between gap-3 rounded-full border taste-hairline bg-paper/92 px-3.5 py-2 shadow-[0_8px_24px_oklch(25.10%_0.0378_259.97/0.08)] backdrop-blur-md"
        :class="showFloatingPill ? 'pointer-events-auto' : 'pointer-events-none'"
      >
        <div class="flex min-w-0 items-center gap-2.5">
          <svg class="h-5 w-5 shrink-0 -rotate-90" viewBox="0 0 24 24" aria-hidden="true">
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="oklch(25.10% 0.0378 259.97 / 0.14)"
              stroke-width="2"
            />
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="var(--taste-accent)"
              stroke-width="2"
              stroke-linecap="round"
              :stroke-dasharray="ringCircumference"
              :stroke-dashoffset="ringDashOffset"
            />
          </svg>
          <span class="truncate text-[12.5px] font-medium text-ink">
            {{ activeChapterTitle }}
          </span>
        </div>

        <button
          type="button"
          :tabindex="showFloatingPill ? 0 : -1"
          class="blog-post-top-btn taste-focus inline-flex h-7 shrink-0 items-center gap-1 rounded-full border taste-hairline bg-ground/70 px-2.5 taste-mono text-[11px] text-ink-soft active:scale-[0.95]"
          aria-label="Scroll to top"
          @click="scrollToTop"
        >
          <ArrowUpIcon class="h-3.5 w-3.5" aria-hidden="true" />
          <span class="hidden sm:inline">Top</span>
        </button>
      </div>
    </div>

    <section class="bento-tile-paper blog-post-paper relative p-7 sm:p-10 lg:p-14">
      <div class="relative mx-auto max-w-[46rem]">
        <div ref="contentRootRef" :style="{ '--reader-font-size': activeFontSize }">
          <ContentRenderer
            :value="post"
            :components="contentComponents"
            class="blog-content blog-post-prose"
          />
        </div>

        <!-- Quiet desktop margin outline (xl+ gutter only; preserves exact 46rem centered prose column) -->
        <aside
          v-if="headings.length"
          aria-label="Blog Post sections"
          class="blog-post-outline hidden xl:block xl:absolute xl:top-0 xl:left-[calc(100%+1.75rem)] xl:bottom-0 xl:w-[11rem] 2xl:left-[calc(100%+2.5rem)] 2xl:w-[13rem]"
        >
          <div class="sticky top-[96px]">
            <p class="m-0 taste-mono text-[11px] uppercase tracking-[0.07em] text-ink-soft/80">
              On this page
            </p>
            <nav class="relative mt-3 border-l taste-hairline pl-3.5">
              <span
                class="blog-post-toc-tick pointer-events-none absolute -left-[1.5px] top-0 w-[2px] rounded-full bg-accent"
                :class="{ 'is-ready': tocReady }"
                :style="tocTickStyle"
                aria-hidden="true"
              />
              <ul class="m-0 list-none space-y-2 p-0">
                <li
                  v-for="(heading, idx) in headings"
                  :key="heading.id"
                >
                  <button
                    :ref="(el) => setTocBtnRef(el, idx)"
                    type="button"
                    class="blog-post-toc-btn taste-focus block w-full text-left text-[12.5px] leading-[1.4]"
                    :class="activeHeadingId === heading.id ? 'font-medium text-ink' : 'text-ink-soft/85'"
                    @click="scrollToHeading(heading.id)"
                  >
                    {{ heading.text }}
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </aside>
      </div>
    </section>

    <!-- Two-up Blog Post study shelf below the paper tile -->
    <section
      v-if="allPosts && allPosts.length > 1"
      aria-label="More Blog Posts"
      class="bento-tile blog-post-shelf p-5 sm:p-7"
    >
      <div class="mx-auto max-w-[46rem]">
        <p class="m-0 taste-mono text-[11px] uppercase tracking-[0.06em] text-ink-soft">
          Blog Posts
        </p>
        <div class="mt-3 grid gap-2.5 sm:grid-cols-2">
          <NuxtLink
            v-for="item in allPosts"
            :key="item.path"
            :to="item.path"
            class="blog-post-shelf-card taste-focus flex flex-col justify-between rounded-[16px] border p-4 text-left active:scale-[0.99]"
            :class="item.path === post.path ? 'border-accent/35 bg-paper' : 'taste-hairline bg-paper/70'"
            :aria-current="item.path === post.path ? 'page' : undefined"
          >
            <div class="flex items-center justify-between gap-2 taste-mono taste-tabular text-[11px] text-ink-soft">
              <span>{{ formatDate(item.date) }}</span>
              <span
                v-if="item.path === post.path"
                class="inline-flex items-center gap-1 text-accent"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true"></span>
                Reading now
              </span>
              <span v-else class="inline-flex items-center gap-1 text-ink-soft">
                Open
                <ArrowRightIcon class="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
            <span class="mt-2 block text-[14.5px] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
              {{ item.title }}
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon, EyeIcon } from '@heroicons/vue/24/outline'
import { ContentRenderer, NuxtPicture } from '#components'
import ThemePicture from '~/components/content/ThemePicture.vue'

interface TocLink {
  id: string
  depth: number
  text: string
}

const contentComponents = {
  'nuxt-picture': NuxtPicture,
  'theme-picture': ThemePicture,
}

const textSizes = [
  { id: 'sm', label: 'A-', size: '0.9375rem', ariaLabel: 'Compact reading size' },
  { id: 'md', label: 'A', size: '1rem', ariaLabel: 'Default reading size' },
  { id: 'lg', label: 'A+', size: '1.09375rem', ariaLabel: 'Large reading size' },
] as const

const route = useRoute()
const postPath = computed(() => `/blog/${route.params.slug}`)

const [{ data: post }, { data: allPosts }] = await Promise.all([
  useAsyncData(postPath.value, () => {
    return queryCollection('blog').path(postPath.value).first()
  }),
  useAsyncData('blog-post-shelf', () => {
    return queryCollection('blog').order('date', 'DESC').all()
  }),
])

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Blog post not found',
  })
}

const currentPost = post.value
const postUrl = `https://fuad.work${currentPost.path}`
const publishedDateTime = new Date(currentPost.date).toISOString()

const formatDate = (date: string | Date) => new Intl.DateTimeFormat('en', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
}).format(new Date(date))

const formattedDate = computed(() => formatDate(currentPost.date))

useSeoMeta({
  title: `${currentPost.title} - Serhii Resnianskyi`,
  description: currentPost.description,
  ogTitle: currentPost.title,
  ogDescription: currentPost.description,
  ogUrl: postUrl,
  ogType: 'article',
  articlePublishedTime: publishedDateTime,
  twitterTitle: currentPost.title,
  twitterDescription: currentPost.description,
  twitterUrl: postUrl,
})

useHead({
  link: [
    { rel: 'canonical', href: postUrl },
  ],
  meta: [
    { key: 'twitter:title', name: 'twitter:title', content: currentPost.title },
    { key: 'twitter:description', name: 'twitter:description', content: currentPost.description },
    { key: 'twitter:url', name: 'twitter:url', content: postUrl },
  ],
})

const articleRef = ref<HTMLElement | null>(null)
const headerRef = ref<HTMLElement | null>(null)
const contentRootRef = ref<HTMLElement | null>(null)
const tocBtnRefs = ref<Array<HTMLElement | null>>([])

const textSize = ref<'sm' | 'md' | 'lg'>('md')
const focusMode = ref(false)
const progress = ref(0)
const showFloatingPill = ref(false)
const activeHeadingId = ref('')
const activeChapterTitle = ref(currentPost.title)
const tocTickTop = ref(0)
const tocTickHeight = ref(16)
const tocReady = ref(false)

let rafId: number | null = null

const ringCircumference = 2 * Math.PI * 9
const ringDashOffset = computed(() => ringCircumference * (1 - progress.value))

const activeFontSize = computed(() => {
  return textSizes.find(s => s.id === textSize.value)?.size ?? '1rem'
})

const headings = computed<TocLink[]>(() => {
  const body = post.value?.body as { toc?: { links?: TocLink[] } } | null | undefined
  const links = body?.toc?.links
  if (!Array.isArray(links)) return []
  return links
    .filter((link): link is TocLink => Boolean(link && typeof link.id === 'string' && typeof link.text === 'string'))
    .map(link => ({
      id: link.id,
      depth: typeof link.depth === 'number' ? link.depth : 2,
      text: link.text,
    }))
})

const tocTickStyle = computed(() => ({
  transform: `translate3d(0, ${tocTickTop.value}px, 0)`,
  height: `${tocTickHeight.value}px`,
}))

function setTocBtnRef(el: Element | ComponentPublicInstance | null, idx: number) {
  if (!el) {
    tocBtnRefs.value[idx] = null
    return
  }
  tocBtnRefs.value[idx] = '$el' in el ? (el.$el as HTMLElement | null) : (el as HTMLElement)
}

function updateTocTick() {
  const idx = headings.value.findIndex(h => h.id === activeHeadingId.value)
  const target = idx >= 0 ? tocBtnRefs.value[idx] : tocBtnRefs.value[0]
  if (!target) return
  tocTickTop.value = target.offsetTop
  tocTickHeight.value = Math.max(14, target.offsetHeight)
}

function measureScroll() {
  rafId = null
  if (typeof window === 'undefined') return

  const articleEl = articleRef.value
  if (articleEl) {
    const rect = articleEl.getBoundingClientRect()
    const totalScrollable = Math.max(1, rect.height - window.innerHeight * 0.78)
    const scrolled = Math.max(0, -rect.top)
    progress.value = Math.min(1, Math.max(0, scrolled / totalScrollable))
  }

  const headerEl = headerRef.value
  if (headerEl) {
    showFloatingPill.value = headerEl.getBoundingClientRect().bottom < 68
  }

  const root = contentRootRef.value
  let currentId = headings.value[0]?.id ?? ''
  let currentChapter = post.value?.title ?? currentPost.title
  if (root && headings.value.length) {
    for (const heading of headings.value) {
      const el = root.querySelector<HTMLElement>(`#${CSS.escape(heading.id)}`)
      if (el && el.getBoundingClientRect().top <= 165) {
        currentId = heading.id
        currentChapter = heading.text
      }
    }
  }

  activeChapterTitle.value = currentChapter
  if (currentId !== activeHeadingId.value) {
    activeHeadingId.value = currentId
    updateTocTick()
  }
}

function onScroll() {
  if (rafId !== null) return
  rafId = requestAnimationFrame(measureScroll)
}

function scrollToHeading(id: string) {
  const root = contentRootRef.value
  const target = root?.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
  if (!target) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && focusMode.value) {
    focusMode.value = false
  }
}

watch(focusMode, (enabled) => {
  if (typeof document === 'undefined') return
  if (enabled) {
    document.documentElement.setAttribute('data-blog-focus', 'true')
  } else {
    document.documentElement.removeAttribute('data-blog-focus')
  }
})

watch(
  () => post.value?.path,
  async () => {
    activeHeadingId.value = headings.value[0]?.id ?? ''
    activeChapterTitle.value = post.value?.title ?? currentPost.title
    await nextTick()
    updateTocTick()
    measureScroll()
  },
)

onMounted(async () => {
  activeHeadingId.value = headings.value[0]?.id ?? ''
  await nextTick()
  updateTocTick()
  measureScroll()
  requestAnimationFrame(() => {
    tocReady.value = true
  })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('keydown', onKeydown)
  if (typeof document !== 'undefined') {
    document.documentElement.removeAttribute('data-blog-focus')
  }
})
</script>

<style scoped>
.blog-post-header-meta,
.blog-post-outline,
.blog-post-shelf,
.blog-post-paper {
  transition: opacity 220ms ease-out, box-shadow 220ms ease-out;
}

.is-focus-mode .blog-post-header-meta {
  opacity: 0.42;
}

.is-focus-mode .blog-post-header:hover .blog-post-header-meta,
.is-focus-mode .blog-post-header:focus-within .blog-post-header-meta {
  opacity: 1;
}

.is-focus-mode .blog-post-outline {
  opacity: 0.16;
}

.is-focus-mode .blog-post-outline:hover,
.is-focus-mode .blog-post-outline:focus-within {
  opacity: 1;
}

.is-focus-mode .blog-post-shelf {
  opacity: 0.25;
}

.is-focus-mode .blog-post-shelf:hover,
.is-focus-mode .blog-post-shelf:focus-within {
  opacity: 1;
}

.is-focus-mode .blog-post-paper {
  box-shadow:
    0 0 0 1px oklch(50.74% 0.1843 259.53 / 0.16),
    0 18px 48px -16px oklch(25.10% 0.0378 259.97 / 0.12);
}

:global(html[data-blog-focus='true']) {
  --taste-ground: var(--taste-ground-focus);
}

:global(html[data-blog-focus='true'] header.sticky),
:global(html[data-blog-focus='true'] footer) {
  opacity: 0.14;
  transition: opacity 220ms ease-out;
}

:global(html[data-blog-focus='true'] header.sticky:hover),
:global(html[data-blog-focus='true'] header.sticky:focus-within),
:global(html[data-blog-focus='true'] footer:hover),
:global(html[data-blog-focus='true'] footer:focus-within) {
  opacity: 1;
}

.blog-post-back,
.blog-post-pill-btn,
.blog-post-top-btn,
.blog-post-shelf-card {
  transition:
    background-color 150ms ease-out,
    border-color 150ms ease-out,
    color 150ms ease-out,
    transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}

.blog-post-back-arrow {
  transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
}

.blog-post-sticky-wrap {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
  transition:
    opacity 190ms ease-out,
    transform 220ms cubic-bezier(0.23, 1, 0.32, 1);
}

.blog-post-sticky-wrap.is-shown {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.blog-post-toc-tick.is-ready {
  transition:
    transform 220ms cubic-bezier(0.23, 1, 0.32, 1),
    height 220ms cubic-bezier(0.23, 1, 0.32, 1);
}

.blog-post-toc-btn {
  transition: color 150ms ease-out;
}

.blog-post-prose {
  font-size: var(--reader-font-size, 1rem);
  transition: font-size 160ms ease-out;
}

.blog-post-prose :deep(h2) {
  scroll-margin-top: 136px;
}

@media (hover: hover) and (pointer: fine) {
  .blog-post-back:hover {
    background: var(--taste-pill-hover);
  }

  .blog-post-back:hover .blog-post-back-arrow {
    transform: translateX(-2px);
  }

  .blog-post-pill-btn:hover:not(.bg-accent),
  .blog-post-top-btn:hover,
  .blog-post-toc-btn:hover {
    color: var(--taste-ink);
  }

  .blog-post-shelf-card:hover {
    border-color: oklch(50.74% 0.1843 259.53 / 0.3);
    background: var(--taste-paper);
  }
}

@media (prefers-reduced-motion: reduce) {
  .blog-post-header-meta,
  .blog-post-outline,
  .blog-post-shelf,
  .blog-post-paper,
  .blog-post-back,
  .blog-post-back-arrow,
  .blog-post-pill-btn,
  .blog-post-top-btn,
  .blog-post-sticky-wrap,
  .blog-post-toc-tick.is-ready,
  .blog-post-toc-btn,
  .blog-post-prose,
  .blog-post-shelf-card {
    transition: none !important;
  }
}
</style>
