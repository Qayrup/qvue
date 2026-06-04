import { onMounted, onUnmounted, ref, type Ref } from 'vue'

export function useScrollTarget(selector: Ref<string | undefined>): Ref<HTMLElement | Window> {
  const target = ref<HTMLElement | Window>(typeof window !== 'undefined' ? window : ({} as Window))

  function resolve(): HTMLElement | Window {
    if (selector.value && typeof window !== 'undefined') {
      const el = document.querySelector(selector.value)
      if (el) return el as HTMLElement
    }
    return typeof window !== 'undefined' ? window : ({} as Window)
  }

  onMounted(() => {
    target.value = resolve()
  })

  return target
}
