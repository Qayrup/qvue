import Space from './QSpace.vue'

export type SpaceDirection = 'horizontal' | 'vertical'
export type SpaceSize = 'small' | 'medium' | 'large'
export type SpaceAlign = 'start' | 'end' | 'center' | 'baseline' | 'stretch'

export interface SpaceProps {
  direction?: SpaceDirection
  size?: SpaceSize | number | [number, number]
  wrap?: boolean
  align?: SpaceAlign
  tag?: string
}

export { Space }
export default Space
