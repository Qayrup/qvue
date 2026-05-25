import { ref, nextTick, type Ref } from 'vue'

export function useLayout(wrapperRef: Ref<HTMLElement | null>) {
  function doLayout() {
    nextTick(() => {
      wrapperRef.value?.offsetHeight // force reflow
    })
  }

  function scrollTo(options: { top?: number; left?: number }) {
    const el = wrapperRef.value
    if (!el) return
    if (options.top !== undefined) el.scrollTop = options.top
    if (options.left !== undefined) el.scrollLeft = options.left
  }

  function setScrollTop(top: number) {
    if (wrapperRef.value) {
      wrapperRef.value.scrollTop = top
    }
  }

  function setScrollLeft(left: number) {
    if (wrapperRef.value) {
      wrapperRef.value.scrollLeft = left
    }
  }

  return { doLayout, scrollTo, setScrollTop, setScrollLeft }
}
