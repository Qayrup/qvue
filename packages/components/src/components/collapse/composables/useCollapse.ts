import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface CollapseContext {
  activeNames: Ref<Array<string | number>>
  accordion: boolean
  toggleItem: (name: string | number) => void
}

export const COLLAPSE_KEY: InjectionKey<CollapseContext> = Symbol('q-collapse')

export function useCollapseContext(): CollapseContext | null {
  return inject(COLLAPSE_KEY, null)
}
