import type { InjectionKey, Ref } from 'vue'
import { inject, provide, ref } from 'vue'

export interface TabPaneData {
  name: string | number
  label: string
  disabled: boolean
  closable: boolean
}

export interface TabsContext {
  activeName: Ref<string | number>
  type: Ref<'line' | 'card' | 'bar' | 'segment'>
  tabPosition: Ref<'top' | 'bottom' | 'left' | 'right'>
  closable: Ref<boolean>
  addable: Ref<boolean>
  lazy: Ref<boolean>
  panes: Ref<TabPaneData[]>
  addPane: (pane: TabPaneData) => void
  removePane: (name: string | number) => void
  setActive: (name: string | number) => void
}

export const TABS_KEY: InjectionKey<TabsContext> = Symbol('q-tabs')

export function useTabsContext(): TabsContext | null {
  return inject(TABS_KEY, null)
}
