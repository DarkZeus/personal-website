import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ComponentPublicInstance, ComputedRef, Ref } from 'vue'

export interface UseGlidingIndicatorOptions {
  activeIndex: Ref<number> | ComputedRef<number>
  enabled?: Ref<boolean> | ComputedRef<boolean>
  inset?: number
  minHeight?: number
  observeWindowResize?: boolean
}

export function useGlidingIndicator(options: UseGlidingIndicatorOptions) {
  const containerRef = ref<HTMLElement | null>(null)
  const itemRefs = ref<Array<HTMLElement | null>>([])
  const top = ref(0)
  const height = ref(0)
  const ready = ref(false)

  const inset = options.inset ?? 0
  const minHeight = options.minHeight ?? 0

  function setItemRef(el: Element | ComponentPublicInstance | null, index: number): void {
    itemRefs.value[index] = el instanceof HTMLElement ? el : null
  }

  function getItem(index: number): HTMLElement | null {
    return itemRefs.value[index] ?? null
  }

  function measure(): void {
    if (options.enabled && !options.enabled.value) return
    const idx = options.activeIndex.value
    const el = idx >= 0 ? itemRefs.value[idx] : null
    if (!el) return
    top.value = el.offsetTop + inset
    height.value = Math.max(minHeight, el.offsetHeight - inset * 2)
  }

  const style = computed(() => ({
    transform: `translateY(${top.value}px)`,
    height: `${height.value}px`,
    opacity: height.value > 0 ? '1' : '0',
  }))

  watch(options.activeIndex, () => {
    nextTick(measure)
  })

  let resizeObserver: ResizeObserver | null = null

  onMounted(() => {
    nextTick(() => {
      measure()
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          ready.value = true
        })
      })
    })

    if (typeof ResizeObserver !== 'undefined' && containerRef.value) {
      resizeObserver = new ResizeObserver(() => {
        measure()
      })
      resizeObserver.observe(containerRef.value)
    }

    if (options.observeWindowResize) {
      window.addEventListener('resize', measure)
    }
  })

  onBeforeUnmount(() => {
    resizeObserver?.disconnect()
    if (options.observeWindowResize) {
      window.removeEventListener('resize', measure)
    }
  })

  return {
    containerRef,
    itemRefs,
    top,
    height,
    ready,
    style,
    setItemRef,
    getItem,
    measure,
  }
}
