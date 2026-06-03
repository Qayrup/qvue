import Row from './QRow.vue'

export interface ResponsiveGutter {
  bp: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'
  value: number | [number, number]
}

export type GutterValue = number | [number, number] | ResponsiveGutter[]

export type RowJustify = 'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly'
export type RowAlign = 'top' | 'middle' | 'bottom' | 'stretch'

export interface RowProps {
  gutter?: GutterValue
  justify?: RowJustify
  align?: RowAlign
  tag?: string
}

export { Row }
export default Row
