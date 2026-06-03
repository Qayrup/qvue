import Split from './QSplit.vue'
import SplitPane from './QSplitPane.vue'

export type SplitDirection = 'horizontal' | 'vertical'

export interface SplitProps {
  direction?: SplitDirection
}

export interface SplitPaneProps {
  size?: number | string
  min?: number
  max?: number
  collapsible?: boolean
  collapsed?: boolean
}

export interface SplitPaneEmits {
  (e: 'update:collapsed', value: boolean): void
  (e: 'collapse'): void
  (e: 'expand'): void
  (e: 'resize', size: number): void
}

export { Split, SplitPane }
export default Split
