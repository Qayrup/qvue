import Scrollbar from './QScrollbar.vue'

export type ScrollbarMode = 'always' | 'hover'

export interface ScrollbarProps {
  height?: string | number
  maxHeight?: string | number
  mode?: ScrollbarMode
  tag?: string
}

export { Scrollbar }
export default Scrollbar
