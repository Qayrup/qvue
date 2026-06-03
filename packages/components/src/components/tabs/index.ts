import Tabs from './QTabs.vue'
import TabPane from './QTabPane.vue'

export type TabsType = 'line' | 'card' | 'bar' | 'segment'
export type TabPosition = 'top' | 'bottom' | 'left' | 'right'

export interface TabsProps {
  modelValue?: string | number
  type?: TabsType
  tabPosition?: TabPosition
  closable?: boolean
  addable?: boolean
  lazy?: boolean
  beforeLeave?: (activeName: string | number, targetName: string | number) => boolean | Promise<boolean>
}

export interface TabsEmits {
  (e: 'update:modelValue', value: string | number): void
  (e: 'tab-click', pane: { name: string | number; label: string }): void
  (e: 'tab-add'): void
  (e: 'tab-remove', name: string | number): void
}

export interface TabPaneProps {
  label?: string
  name: string | number
  disabled?: boolean
  closable?: boolean
  lazy?: boolean
}

export interface TabPaneData {
  name: string | number
  label: string
  disabled: boolean
  closable: boolean
}

export { Tabs, TabPane }
export default Tabs
