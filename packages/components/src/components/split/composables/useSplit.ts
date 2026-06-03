import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface PaneInfo {
  index: number
  size: Ref<number | null>
  min: () => number
  max: () => number
  collapsible: () => boolean
  collapsed: Ref<boolean>
  el: Ref<HTMLElement | null>
}

export interface SplitContext {
  direction: Ref<'horizontal' | 'vertical'>
  panes: Ref<PaneInfo[]>
  registerPane: (info: PaneInfo) => void
  unregisterPane: (index: number) => void
}

export const SPLIT_KEY: InjectionKey<SplitContext> = Symbol('q-split')

export function useSplitContext(): SplitContext | null {
  return inject(SPLIT_KEY, null)
}
