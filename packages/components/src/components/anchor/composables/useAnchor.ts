import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface AnchorContext {
  activeKey: Ref<string>
  scrollTo: (href: string) => void
}

export const ANCHOR_KEY: InjectionKey<AnchorContext> = Symbol('q-anchor')

export function useAnchorContext(): AnchorContext | null {
  return inject(ANCHOR_KEY, null)
}
