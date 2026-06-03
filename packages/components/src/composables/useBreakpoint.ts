import { ref, onMounted, onUnmounted, type Ref } from 'vue'

export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'

const BREAKPOINTS: Record<Breakpoint, number> = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1400,
}

const queries = new Map<Breakpoint, MediaQueryList>()
const listeners = new Set<(bp: Breakpoint) => void>()

export function useBreakpoint(): Ref<Breakpoint> {
  const current = ref<Breakpoint>('xs')

  const update = () => {
    const width = window.innerWidth
    const entries = Object.entries(BREAKPOINTS) as [Breakpoint, number][]
    let bp: Breakpoint = 'xs'
    for (const [key, min] of entries) {
      if (width >= min) bp = key
    }
    current.value = bp
  }

  if (typeof window !== 'undefined') {
    onMounted(() => {
      update()
      window.addEventListener('resize', update)
    })
    onUnmounted(() => {
      window.removeEventListener('resize', update)
    })
  }

  return current
}
