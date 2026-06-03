import Divider from './QDivider.vue'

export type DividerDirection = 'horizontal' | 'vertical'
export type DividerContentPosition = 'left' | 'center' | 'right'

export interface DividerProps {
  direction?: DividerDirection
  contentPosition?: DividerContentPosition
  dashed?: boolean
  borderStyle?: string
}

export { Divider }
export default Divider
