<template>
  <Teleport to="body">
    <div
      v-if="isOpen && activeSlide"
      ref="dialogRef"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      data-print-hide
      class="ramka-dialog fixed inset-0 z-50 flex flex-col select-none"
      :class="{
        'ramka-dialog--entered': hasEntered,
        'ramka-dialog--closing': isClosing,
        'ramka-dialog--dragging': isDraggingPull,
      }"
      :style="dialogStyle"
      @keydown="onDialogKeydown"
    >
      <!-- Daylight translucent backdrop -->
      <div
        class="ramka-backdrop fixed inset-0 -z-10"
        :style="{ opacity: backdropOpacity }"
        @click="requestClose('backdrop')"
      />

      <!-- Top chrome -->
      <header
        class="ramka-chrome relative z-10 flex items-center justify-between gap-4 px-5 py-4 text-sm leading-[1.5] sm:px-8 sm:py-5"
        :style="{ opacity: chromeOpacity }"
      >
        <div class="flex min-w-0 items-center gap-3 text-ink-meta tabular-nums">
          <span v-if="slides.length > 1">{{ activeIndex + 1 }} / {{ slides.length }}</span>
          <button
            v-if="zoomScale > 1.01"
            type="button"
            class="monolith-link focus-ring text-ink-meta hover:text-ink"
            @click="resetZoom()"
          >
            {{ Math.round(zoomScale * 100) }}% · Reset
          </button>
        </div>

        <div class="flex items-center gap-4">
          <button
            ref="closeButtonRef"
            type="button"
            class="monolith-link focus-ring font-medium text-ink"
            aria-label="Close image viewer"
            @click="requestClose('button')"
          >
            Close
          </button>
        </div>
      </header>

      <!-- Native CSS scroll-snap slides track -->
      <div class="relative flex min-h-0 flex-1 items-center">
        <button
          v-if="slides.length > 1 && activeIndex > 0"
          type="button"
          class="ramka-nav ramka-chrome focus-ring absolute left-4 z-20 hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-canvas/90 text-ink transition-colors hover:border-line-strong sm:inline-flex"
          :style="{ opacity: chromeOpacity }"
          aria-label="Previous image"
          @click="goToSlide(activeIndex - 1)"
        >
          ←
        </button>

        <div
          ref="trackRef"
          class="ramka-track flex h-full w-full items-center"
          :class="zoomScale > 1.01 ? 'overflow-hidden' : 'overflow-x-auto'"
          @scroll.passive="onTrackScroll"
        >
          <div
            v-for="(slide, index) in slides"
            :key="slide.id"
            class="ramka-slide flex h-full w-full shrink-0 items-center justify-center px-4 py-2 sm:px-16 sm:py-4"
            @click.self="requestClose('backdrop')"
          >
            <div
              class="ramka-stage relative flex max-h-full max-w-full items-center justify-center"
              :class="{
                'touch-pan-x': zoomScale <= 1.01 && !isDraggingPull,
                'touch-none': zoomScale > 1.01 || isDraggingPull,
                'cursor-zoom-in': zoomScale <= 1.01 && !isDraggingPull,
                'cursor-grab': zoomScale > 1.01 && !isPanning,
                'cursor-grabbing': isPanning || isDraggingPull,
              }"
              :style="index === activeIndex ? mediaTransformStyle : undefined"
              @pointerdown="index === activeIndex ? onMediaPointerDown($event) : undefined"
              @pointermove="index === activeIndex ? onMediaPointerMove($event) : undefined"
              @pointerup="index === activeIndex ? onMediaPointerUp($event) : undefined"
              @pointercancel="index === activeIndex ? onMediaPointerUp($event) : undefined"
              @wheel="index === activeIndex ? onMediaWheel($event) : undefined"
              @dblclick="index === activeIndex ? onMediaDoubleClick($event) : undefined"
            >
              <img
                :ref="bindSlideImgRef(index)"
                :src="slide.fullSrc"
                :alt="slide.alt"
                :width="slide.width"
                :height="slide.height"
                decoding="async"
                draggable="false"
                class="ramka-media block h-auto max-h-[calc(100dvh-9rem)] w-auto max-w-[calc(100vw-2rem)] rounded-lg border border-line bg-well object-contain sm:max-w-[calc(100vw-9rem)]"
                :style="
                  index === activeIndex && activeMorphName
                    ? { viewTransitionName: activeMorphName }
                    : undefined
                "
              />
            </div>
          </div>
        </div>

        <button
          v-if="slides.length > 1 && activeIndex < slides.length - 1"
          type="button"
          class="ramka-nav ramka-chrome focus-ring absolute right-4 z-20 hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-canvas/90 text-ink transition-colors hover:border-line-strong sm:inline-flex"
          :style="{ opacity: chromeOpacity }"
          aria-label="Next image"
          @click="goToSlide(activeIndex + 1)"
        >
          →
        </button>
      </div>

      <!-- Bottom caption -->
      <footer
        class="ramka-chrome relative z-10 flex min-h-12 items-center justify-center px-5 py-3 text-center text-sm leading-[1.5] text-ink-meta sm:px-8 sm:py-4"
        :style="{ opacity: chromeOpacity }"
      >
        <p v-if="activeSlide.caption || activeSlide.alt" class="max-w-[60ch]">
          {{ activeSlide.caption || activeSlide.alt }}
        </p>
      </footer>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

interface LightboxSlide {
  id: string
  triggerEl: HTMLElement
  sourceImg: HTMLImageElement
  fullSrc: string
  alt: string
  caption: string
  width?: number
  height?: number
}

interface PointerSample {
  y: number
  t: number
}

const props = defineProps<{
  container: HTMLElement | null
}>()

const MIN_ZOOM = 1
const MAX_ZOOM = 4
const DOUBLE_TAP_ZOOM = 2.25
const PULL_THRESHOLD = 110
const PULL_PROJECTED_THRESHOLD = 180
const GESTURE_HYSTERESIS = 10
const MORPH_NAME = 'ramka-media'

const isOpen = ref(false)
const hasEntered = ref(false)
const isClosing = ref(false)
const slides = ref<LightboxSlide[]>([])
const activeIndex = ref(0)
const activeMorphName = ref<string | null>(null)

const dialogRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
const slideImgRefs = new Map<number, HTMLImageElement>()

// Transform state (all compositor-only translate3d + scale)
const zoomScale = ref(1)
const panX = ref(0)
const panY = ref(0)
const pullY = ref(0)
const isPanning = ref(false)
const isDraggingPull = ref(false)
const isAnimatingTransform = ref(false)

let hiddenSourceImg: HTMLImageElement | null = null
let previouslyFocusedEl: HTMLElement | null = null
let previousBodyOverflow = ''
let previousBodyPaddingRight = ''
let scrollSyncFrame = 0
let closeFallbackTimer: ReturnType<typeof setTimeout> | null = null
let cleanupBindings: Array<() => void> = []

// Multi-pointer gesture state
const activePointers = new Map<number, { x: number; y: number }>()
let gestureMode: 'none' | 'pan' | 'pull' | 'pinch' = 'none'
let dragStartX = 0
let dragStartY = 0
let dragOriginPanX = 0
let dragOriginPanY = 0
let pinchStartDistance = 0
let pinchStartScale = 1
let pinchStartPanX = 0
let pinchStartPanY = 0
let pinchStartMidX = 0
let pinchStartMidY = 0
let pullSamples: PointerSample[] = []
let lastTapTime = 0
let lastTapX = 0
let lastTapY = 0
let pointerMoved = false

const activeSlide = computed(() => slides.value[activeIndex.value] ?? null)

const backdropOpacity = computed(() => {
  if (isClosing.value) return 0
  if (isDraggingPull.value) {
    return Math.max(0.12, 1 - Math.abs(pullY.value) / 360)
  }
  return 1
})

const chromeOpacity = computed(() => {
  if (isClosing.value) return 0
  if (isDraggingPull.value) {
    return Math.max(0, 1 - Math.abs(pullY.value) / 140)
  }
  return 1
})

const dialogStyle = computed(() =>
  isDraggingPull.value
    ? { '--ramka-pull-ratio': String(Math.min(1, Math.abs(pullY.value) / 360)) }
    : undefined,
)

const mediaTransformStyle = computed(() => {
  const pullScale = isDraggingPull.value ? Math.max(0.86, 1 - Math.abs(pullY.value) / 1400) : 1
  const tx = zoomScale.value > 1.001 ? panX.value : 0
  const ty = zoomScale.value > 1.001 ? panY.value : pullY.value
  const scale = zoomScale.value * pullScale

  return {
    transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
    transition: isAnimatingTransform.value
      ? 'transform 240ms cubic-bezier(0.23, 1, 0.32, 1), opacity 200ms cubic-bezier(0.23, 1, 0.32, 1)'
      : 'none',
    opacity: isClosing.value && Math.abs(pullY.value) > 0 ? 0 : 1,
  }
})

function bindSlideImgRef(index: number) {
  return (el: Element | ComponentPublicInstance | null) => {
    if (el instanceof HTMLImageElement) {
      slideImgRefs.set(index, el)
    } else {
      slideImgRefs.delete(index)
    }
  }
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function supportsViewTransitions(): boolean {
  return (
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    !prefersReducedMotion()
  )
}

function resolveFullSrc(img: HTMLImageElement, explicitSrc?: string): string {
  if (explicitSrc) return explicitSrc
  const rawSrc = img.getAttribute('src') || img.currentSrc || img.src
  // Decode /_ipx/.../images/... back to full-resolution original asset for crisp zooming
  const ipxMatch = rawSrc.match(/^\/_ipx\/[^/]+(\/.*)$/)
  if (ipxMatch?.[1]) return ipxMatch[1]
  return img.currentSrc || rawSrc
}

function collectSlides(): LightboxSlide[] {
  const root = props.container
  if (!root) return []

  const results: LightboxSlide[] = []
  const handledImages = new Set<HTMLImageElement>()

  // 1. Handle ThemePicture groups (picks whichever light/dark specimen is currently visible)
  const groups = root.querySelectorAll<HTMLElement>('[data-lightbox-group]')
  for (const group of groups) {
    const imgs = Array.from(group.querySelectorAll<HTMLImageElement>('img'))
    for (const img of imgs) handledImages.add(img)

    const activeImg = imgs.find((img) => !img.closest('[aria-hidden="true"]')) ?? imgs[0]
    if (!activeImg) continue

    const triggerEl = group.querySelector<HTMLElement>('[data-lightbox-trigger]') ?? activeImg
    const explicitSrc = activeImg.dataset.lightboxSrc || group.dataset.lightboxSrc
    const caption = group.dataset.lightboxCaption || ''

    results.push({
      id: `group-${results.length}-${explicitSrc ?? activeImg.src}`,
      triggerEl,
      sourceImg: activeImg,
      fullSrc: resolveFullSrc(activeImg, explicitSrc),
      alt: activeImg.alt || '',
      caption,
      width: Number(activeImg.getAttribute('width')) || activeImg.naturalWidth || undefined,
      height: Number(activeImg.getAttribute('height')) || activeImg.naturalHeight || undefined,
    })
  }

  // 2. Handle standalone prose images (NuxtPicture, plain Markdown images)
  const allImgs = Array.from(root.querySelectorAll<HTMLImageElement>('img'))
  for (const img of allImgs) {
    if (handledImages.has(img)) continue
    if (img.closest('[aria-hidden="true"]')) continue

    const figure = img.closest('figure')
    const figcaption = figure?.querySelector('figcaption')?.textContent?.trim() ?? ''

    results.push({
      id: `img-${results.length}-${img.getAttribute('src') ?? img.src}`,
      triggerEl: img,
      sourceImg: img,
      fullSrc: resolveFullSrc(img),
      alt: img.alt || '',
      caption: figcaption,
      width: Number(img.getAttribute('width')) || img.naturalWidth || undefined,
      height: Number(img.getAttribute('height')) || img.naturalHeight || undefined,
    })
  }

  // Maintain document order
  results.sort((a, b) => {
    const pos = a.triggerEl.compareDocumentPosition(b.triggerEl)
    if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1
    return 0
  })

  return results
}

function bindContainerImages() {
  unbindContainerImages()
  const root = props.container
  if (!root) return

  const initialSlides = collectSlides()
  for (const slide of initialSlides) {
    const trigger = slide.triggerEl
    const isNativeButton = trigger.tagName === 'BUTTON'
    const hasExplicitTrigger = trigger.hasAttribute('data-lightbox-trigger') || isNativeButton

    if (!hasExplicitTrigger) {
      trigger.setAttribute('tabindex', '0')
      trigger.setAttribute('role', 'button')
      trigger.setAttribute(
        'aria-label',
        slide.alt ? `Inspect image: ${slide.alt}` : 'Inspect image',
      )
      trigger.dataset.lightboxEnhanced = 'true'
    }

    const onClick = (event: Event) => {
      event.preventDefault()
      void openFromTrigger(trigger)
    }

    const onKeydown = (event: KeyboardEvent) => {
      if (isNativeButton) return
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        void openFromTrigger(trigger)
      }
    }

    trigger.addEventListener('click', onClick)
    trigger.addEventListener('keydown', onKeydown)

    cleanupBindings.push(() => {
      trigger.removeEventListener('click', onClick)
      trigger.removeEventListener('keydown', onKeydown)
      if (!hasExplicitTrigger) {
        trigger.removeAttribute('tabindex')
        trigger.removeAttribute('role')
        trigger.removeAttribute('aria-label')
        delete trigger.dataset.lightboxEnhanced
      }
    })
  }
}

function unbindContainerImages() {
  for (const dispose of cleanupBindings) dispose()
  cleanupBindings = []
}

function lockBodyScroll() {
  const beforeClientWidth = document.documentElement.clientWidth
  previousBodyOverflow = document.body.style.overflow
  previousBodyPaddingRight = document.body.style.paddingRight
  document.body.style.overflow = 'hidden'
  const scrollbarDelta = document.documentElement.clientWidth - beforeClientWidth
  if (scrollbarDelta > 0) {
    document.body.style.paddingRight = `${scrollbarDelta}px`
  }
}

function unlockBodyScroll() {
  document.body.style.overflow = previousBodyOverflow
  document.body.style.paddingRight = previousBodyPaddingRight
}

function setHiddenSource(img: HTMLImageElement | null) {
  if (hiddenSourceImg && hiddenSourceImg !== img) {
    hiddenSourceImg.style.visibility = ''
  }
  hiddenSourceImg = img
  if (hiddenSourceImg) {
    hiddenSourceImg.style.visibility = 'hidden'
  }
}

function resetGestureState() {
  zoomScale.value = MIN_ZOOM
  panX.value = 0
  panY.value = 0
  pullY.value = 0
  isPanning.value = false
  isDraggingPull.value = false
  isAnimatingTransform.value = false
  gestureMode = 'none'
  activePointers.clear()
  pullSamples = []
}

async function openFromTrigger(trigger: HTMLElement) {
  if (isOpen.value) return

  // Re-collect fresh slides so ThemePicture Light/Dark state is always current
  const freshSlides = collectSlides()
  const idx = freshSlides.findIndex((s) => s.triggerEl === trigger)
  if (idx === -1) return

  const targetSlide = freshSlides[idx]
  if (!targetSlide) return

  previouslyFocusedEl =
    document.activeElement instanceof HTMLElement ? document.activeElement : trigger
  slides.value = freshSlides
  activeIndex.value = idx
  resetGestureState()
  isClosing.value = false
  hasEntered.value = false
  lockBodyScroll()

  const sourceImg = targetSlide.sourceImg
  const canMorph = supportsViewTransitions() && isElementInViewport(sourceImg)

  if (canMorph) {
    sourceImg.style.viewTransitionName = MORPH_NAME
    const transition = document.startViewTransition(async () => {
      sourceImg.style.viewTransitionName = ''
      setHiddenSource(sourceImg)
      activeMorphName.value = MORPH_NAME
      isOpen.value = true
      hasEntered.value = true
      await nextTick()
      scrollTrackToIndex(idx, 'instant')
    })

    try {
      await transition.finished
    } catch {
      // Interrupted transitions are safe to ignore
    } finally {
      sourceImg.style.viewTransitionName = ''
      activeMorphName.value = null
    }
  } else {
    setHiddenSource(sourceImg)
    isOpen.value = true
    await nextTick()
    scrollTrackToIndex(idx, 'instant')
    requestAnimationFrame(() => {
      hasEntered.value = true
    })
  }

  await nextTick()
  closeButtonRef.value?.focus({ preventScroll: true })
}

function isElementInViewport(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect()
  return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight
}

function finalizeClose() {
  if (closeFallbackTimer) {
    clearTimeout(closeFallbackTimer)
    closeFallbackTimer = null
  }
  activeMorphName.value = null
  setHiddenSource(null)
  isOpen.value = false
  isClosing.value = false
  hasEntered.value = false
  resetGestureState()
  unlockBodyScroll()
  previouslyFocusedEl?.focus({ preventScroll: true })
  previouslyFocusedEl = null
}

async function requestClose(reason: 'button' | 'backdrop' | 'escape' | 'pull') {
  if (!isOpen.value || isClosing.value) return

  const slide = activeSlide.value
  const sourceImg = slide?.sourceImg ?? null

  if (reason === 'pull') {
    isClosing.value = true
    isDraggingPull.value = false
    isAnimatingTransform.value = true
    const exitDirection = pullY.value >= 0 ? 1 : -1
    pullY.value = exitDirection * Math.max(240, window.innerHeight * 0.45)
    closeFallbackTimer = setTimeout(finalizeClose, prefersReducedMotion() ? 20 : 210)
    return
  }

  const canMorphBack =
    supportsViewTransitions() &&
    zoomScale.value <= 1.01 &&
    Math.abs(pullY.value) < 4 &&
    sourceImg !== null &&
    isElementInViewport(sourceImg)

  if (canMorphBack && sourceImg) {
    activeMorphName.value = MORPH_NAME
    await nextTick()
    const transition = document.startViewTransition(async () => {
      activeMorphName.value = null
      isOpen.value = false
      setHiddenSource(null)
      sourceImg.style.viewTransitionName = MORPH_NAME
      await nextTick()
    })

    try {
      await transition.finished
    } catch {
      // Interrupted transitions are safe to ignore
    } finally {
      sourceImg.style.viewTransitionName = ''
      finalizeClose()
    }
    return
  }

  isClosing.value = true
  closeFallbackTimer = setTimeout(finalizeClose, prefersReducedMotion() ? 20 : 180)
}

function scrollTrackToIndex(index: number, behavior: ScrollBehavior) {
  const track = trackRef.value
  if (!track) return
  track.scrollTo({
    left: index * track.clientWidth,
    behavior,
  })
}

function goToSlide(index: number) {
  if (index < 0 || index >= slides.value.length || index === activeIndex.value) return
  resetZoom(false)
  activeIndex.value = index
  setHiddenSource(slides.value[index]?.sourceImg ?? null)
  scrollTrackToIndex(index, prefersReducedMotion() ? 'instant' : 'smooth')
}

function onTrackScroll() {
  if (zoomScale.value > 1.01) return
  if (scrollSyncFrame) return
  scrollSyncFrame = requestAnimationFrame(() => {
    scrollSyncFrame = 0
    const track = trackRef.value
    if (!track || track.clientWidth <= 0) return
    const nextIdx = Math.round(track.scrollLeft / track.clientWidth)
    const clamped = Math.max(0, Math.min(slides.value.length - 1, nextIdx))
    if (clamped !== activeIndex.value) {
      activeIndex.value = clamped
      setHiddenSource(slides.value[clamped]?.sourceImg ?? null)
    }
  })
}

function getPanBounds(scale: number): { maxX: number; maxY: number } {
  const img = slideImgRefs.get(activeIndex.value)
  if (!img || scale <= 1) return { maxX: 0, maxY: 0 }
  const baseW = img.offsetWidth
  const baseH = img.offsetHeight
  const viewportW = window.innerWidth
  const viewportH = window.innerHeight - 120
  const maxX = Math.max(0, (baseW * scale - viewportW) / 2 + 24)
  const maxY = Math.max(0, (baseH * scale - viewportH) / 2 + 24)
  return { maxX, maxY }
}

function clampPan(x: number, y: number, scale: number): { x: number; y: number } {
  const { maxX, maxY } = getPanBounds(scale)
  return {
    x: Math.max(-maxX, Math.min(maxX, x)),
    y: Math.max(-maxY, Math.min(maxY, y)),
  }
}

function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot))
}

function applySoftPanBounds(x: number, y: number, scale: number): { x: number; y: number } {
  const { maxX, maxY } = getPanBounds(scale)
  const softX =
    x > maxX ? maxX + rubberband(x - maxX, 240) : x < -maxX ? -maxX - rubberband(-maxX - x, 240) : x
  const softY =
    y > maxY ? maxY + rubberband(y - maxY, 240) : y < -maxY ? -maxY - rubberband(-maxY - y, 240) : y
  return { x: softX, y: softY }
}

function setZoomAroundPoint(nextScale: number, clientX: number, clientY: number, animate: boolean) {
  const clampedScale = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextScale))
  const prevScale = zoomScale.value

  if (clampedScale <= 1.01) {
    resetZoom(animate)
    return
  }

  const centerX = window.innerWidth / 2
  const centerY = window.innerHeight / 2
  const offsetX = clientX - centerX
  const offsetY = clientY - centerY
  const scaleRatio = clampedScale / prevScale

  const rawX = offsetX - (offsetX - panX.value) * scaleRatio
  const rawY = offsetY - (offsetY - panY.value) * scaleRatio
  const clamped = clampPan(rawX, rawY, clampedScale)

  isAnimatingTransform.value = animate && !prefersReducedMotion()
  zoomScale.value = clampedScale
  panX.value = clamped.x
  panY.value = clamped.y
}

function resetZoom(animate = true) {
  isAnimatingTransform.value = animate && !prefersReducedMotion()
  zoomScale.value = MIN_ZOOM
  panX.value = 0
  panY.value = 0
}

function onMediaDoubleClick(event: MouseEvent) {
  if (zoomScale.value > 1.01) {
    resetZoom(true)
  } else {
    setZoomAroundPoint(DOUBLE_TAP_ZOOM, event.clientX, event.clientY, true)
  }
}

function onMediaWheel(event: WheelEvent) {
  // Ctrl+wheel (and macOS trackpad pinch-to-zoom) zooms anchored at cursor
  if (event.ctrlKey || event.metaKey) {
    event.preventDefault()
    const zoomFactor = Math.exp(-event.deltaY * 0.01)
    setZoomAroundPoint(zoomScale.value * zoomFactor, event.clientX, event.clientY, false)
  }
}

function projectMomentum(velocityPxPerSec: number, decelerationRate = 0.996): number {
  return ((velocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate)
}

function computePullVelocity(): number {
  if (pullSamples.length < 2) return 0
  const last = pullSamples[pullSamples.length - 1]
  const first = pullSamples[0]
  if (!last || !first) return 0
  const dt = last.t - first.t
  if (dt <= 0) return 0
  return ((last.y - first.y) / dt) * 1000
}

function onMediaPointerDown(event: PointerEvent) {
  if (event.button !== 0 && event.pointerType === 'mouse') return

  const stage = event.currentTarget as HTMLElement
  stage.setPointerCapture(event.pointerId)
  activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
  isAnimatingTransform.value = false
  pointerMoved = false

  if (activePointers.size === 2) {
    const pts = Array.from(activePointers.values())
    const p1 = pts[0]
    const p2 = pts[1]
    if (p1 && p2) {
      gestureMode = 'pinch'
      isPanning.value = false
      isDraggingPull.value = false
      pullY.value = 0
      pinchStartDistance = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1
      pinchStartScale = zoomScale.value
      pinchStartPanX = panX.value
      pinchStartPanY = panY.value
      pinchStartMidX = (p1.x + p2.x) / 2
      pinchStartMidY = (p1.y + p2.y) / 2
    }
    return
  }

  dragStartX = event.clientX
  dragStartY = event.clientY
  dragOriginPanX = panX.value
  dragOriginPanY = panY.value
  pullSamples = [{ y: event.clientY, t: performance.now() }]
  gestureMode = zoomScale.value > 1.01 ? 'pan' : 'none'
  if (gestureMode === 'pan') {
    isPanning.value = true
  }
}

function onMediaPointerMove(event: PointerEvent) {
  if (!activePointers.has(event.pointerId)) return
  activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY })

  if (gestureMode === 'pinch' && activePointers.size >= 2) {
    const pts = Array.from(activePointers.values())
    const p1 = pts[0]
    const p2 = pts[1]
    if (!p1 || !p2) return

    const distance = Math.hypot(p2.x - p1.x, p2.y - p1.y)
    const midX = (p1.x + p2.x) / 2
    const midY = (p1.y + p2.y) / 2
    const nextScale = Math.max(
      MIN_ZOOM,
      Math.min(MAX_ZOOM, pinchStartScale * (distance / pinchStartDistance)),
    )

    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
    const ratio = nextScale / pinchStartScale
    const anchorX = pinchStartMidX - centerX
    const anchorY = pinchStartMidY - centerY
    const rawX = midX - centerX - (anchorX - pinchStartPanX) * ratio
    const rawY = midY - centerY - (anchorY - pinchStartPanY) * ratio
    const bounded = applySoftPanBounds(rawX, rawY, nextScale)

    zoomScale.value = nextScale
    panX.value = bounded.x
    panY.value = bounded.y
    pointerMoved = true
    return
  }

  const dx = event.clientX - dragStartX
  const dy = event.clientY - dragStartY
  if (Math.hypot(dx, dy) > 4) pointerMoved = true

  if (gestureMode === 'pan') {
    const bounded = applySoftPanBounds(dragOriginPanX + dx, dragOriginPanY + dy, zoomScale.value)
    panX.value = bounded.x
    panY.value = bounded.y
    return
  }

  if (gestureMode === 'none' && zoomScale.value <= 1.01) {
    if (Math.abs(dy) > GESTURE_HYSTERESIS && Math.abs(dy) > Math.abs(dx) * 1.25) {
      gestureMode = 'pull'
      isDraggingPull.value = true
    } else {
      return
    }
  }

  if (gestureMode === 'pull') {
    pullY.value = dy
    const now = performance.now()
    pullSamples.push({ y: event.clientY, t: now })
    // Keep last ~90ms for accurate release velocity
    while (pullSamples.length > 2 && pullSamples[0] && now - pullSamples[0].t > 90) {
      pullSamples.shift()
    }
  }
}

function onMediaPointerUp(event: PointerEvent) {
  const stage = event.currentTarget as HTMLElement
  if (stage.hasPointerCapture(event.pointerId)) {
    stage.releasePointerCapture(event.pointerId)
  }
  activePointers.delete(event.pointerId)

  if (gestureMode === 'pinch') {
    if (activePointers.size < 2) {
      gestureMode = 'none'
      if (zoomScale.value <= 1.04) {
        resetZoom(true)
      } else {
        const clamped = clampPan(panX.value, panY.value, zoomScale.value)
        isAnimatingTransform.value = !prefersReducedMotion()
        panX.value = clamped.x
        panY.value = clamped.y
      }
    }
    return
  }

  if (gestureMode === 'pan') {
    isPanning.value = false
    gestureMode = 'none'
    const clamped = clampPan(panX.value, panY.value, zoomScale.value)
    isAnimatingTransform.value = !prefersReducedMotion()
    panX.value = clamped.x
    panY.value = clamped.y
    return
  }

  if (gestureMode === 'pull') {
    const velocity = computePullVelocity()
    const projected = pullY.value + projectMomentum(velocity)
    gestureMode = 'none'

    if (
      Math.abs(pullY.value) > PULL_THRESHOLD ||
      (Math.abs(projected) > PULL_PROJECTED_THRESHOLD &&
        Math.sign(velocity) === Math.sign(pullY.value))
    ) {
      void requestClose('pull')
    } else {
      isDraggingPull.value = false
      isAnimatingTransform.value = !prefersReducedMotion()
      pullY.value = 0
    }
    return
  }

  // Touch double-tap zoom support
  if (event.pointerType === 'touch' && !pointerMoved) {
    const now = performance.now()
    const withinTime = now - lastTapTime < 280
    const withinDist = Math.hypot(event.clientX - lastTapX, event.clientY - lastTapY) < 32
    if (withinTime && withinDist) {
      lastTapTime = 0
      if (zoomScale.value > 1.01) {
        resetZoom(true)
      } else {
        setZoomAroundPoint(DOUBLE_TAP_ZOOM, event.clientX, event.clientY, true)
      }
    } else {
      lastTapTime = now
      lastTapX = event.clientX
      lastTapY = event.clientY
    }
  }
}

function getFocusableControls(): HTMLElement[] {
  if (!dialogRef.value) return []
  return Array.from(
    dialogRef.value.querySelectorAll<HTMLElement>(
      'button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.offsetParent !== null)
}

function onDialogKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    void requestClose('escape')
    return
  }

  if (event.key === 'Tab') {
    const controls = getFocusableControls()
    if (!controls.length) return
    const currentIdx = controls.indexOf(document.activeElement as HTMLElement)
    const nextIdx = event.shiftKey
      ? currentIdx <= 0
        ? controls.length - 1
        : currentIdx - 1
      : currentIdx >= controls.length - 1
        ? 0
        : currentIdx + 1
    event.preventDefault()
    controls[nextIdx]?.focus()
    return
  }

  if (event.key === 'ArrowRight') {
    event.preventDefault()
    if (zoomScale.value > 1.01) {
      const clamped = clampPan(panX.value - 80, panY.value, zoomScale.value)
      isAnimatingTransform.value = !prefersReducedMotion()
      panX.value = clamped.x
      panY.value = clamped.y
    } else {
      goToSlide(activeIndex.value + 1)
    }
    return
  }

  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    if (zoomScale.value > 1.01) {
      const clamped = clampPan(panX.value + 80, panY.value, zoomScale.value)
      isAnimatingTransform.value = !prefersReducedMotion()
      panX.value = clamped.x
      panY.value = clamped.y
    } else {
      goToSlide(activeIndex.value - 1)
    }
    return
  }

  if (event.key === 'ArrowUp' && zoomScale.value > 1.01) {
    event.preventDefault()
    const clamped = clampPan(panX.value, panY.value + 80, zoomScale.value)
    isAnimatingTransform.value = !prefersReducedMotion()
    panX.value = clamped.x
    panY.value = clamped.y
    return
  }

  if (event.key === 'ArrowDown' && zoomScale.value > 1.01) {
    event.preventDefault()
    const clamped = clampPan(panX.value, panY.value - 80, zoomScale.value)
    isAnimatingTransform.value = !prefersReducedMotion()
    panX.value = clamped.x
    panY.value = clamped.y
    return
  }

  if (event.key === 'Home' && slides.value.length > 1) {
    event.preventDefault()
    goToSlide(0)
    return
  }

  if (event.key === 'End' && slides.value.length > 1) {
    event.preventDefault()
    goToSlide(slides.value.length - 1)
    return
  }

  if (event.key === '+' || event.key === '=') {
    event.preventDefault()
    setZoomAroundPoint(zoomScale.value * 1.4, window.innerWidth / 2, window.innerHeight / 2, true)
    return
  }

  if (event.key === '-' || event.key === '_') {
    event.preventDefault()
    setZoomAroundPoint(zoomScale.value / 1.4, window.innerWidth / 2, window.innerHeight / 2, true)
    return
  }

  if (event.key === '0') {
    event.preventDefault()
    resetZoom(true)
  }
}

watch(
  () => props.container,
  () => {
    void nextTick().then(bindContainerImages)
  },
)

onMounted(() => {
  void nextTick().then(bindContainerImages)
})

onBeforeUnmount(() => {
  unbindContainerImages()
  if (scrollSyncFrame) cancelAnimationFrame(scrollSyncFrame)
  if (closeFallbackTimer) clearTimeout(closeFallbackTimer)
  if (isOpen.value) {
    setHiddenSource(null)
    unlockBodyScroll()
  }
})
</script>

<style scoped>
.ramka-dialog {
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.23, 1, 0.32, 1);
}

.ramka-dialog--entered {
  opacity: 1;
}

.ramka-dialog--closing {
  opacity: 0;
}

.ramka-backdrop {
  background-color: oklch(100% 0 0 / 0.94);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  transition: opacity 180ms cubic-bezier(0.23, 1, 0.32, 1);
}

.ramka-dialog--dragging .ramka-backdrop,
.ramka-dialog--dragging .ramka-chrome {
  transition: none;
}

.ramka-chrome {
  transition: opacity 160ms ease;
}

.ramka-track {
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.ramka-track::-webkit-scrollbar {
  display: none;
}

.ramka-slide {
  scroll-snap-align: center;
  scroll-snap-stop: always;
}

.ramka-stage {
  will-change: transform;
}

.ramka-media {
  box-shadow:
    0 24px 64px -20px oklch(0% 0 0 / 0.14),
    0 2px 10px -2px oklch(0% 0 0 / 0.05);
}

@media (prefers-reduced-motion: reduce) {
  .ramka-dialog,
  .ramka-backdrop,
  .ramka-chrome {
    transition: opacity 120ms ease;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .ramka-backdrop {
    background-color: var(--color-canvas);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
</style>
