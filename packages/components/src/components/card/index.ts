import Card from './QCard.vue'

export type CardShadow = 'always' | 'hover' | 'never'

export interface CardProps {
  shadow?: CardShadow
  border?: boolean
  tag?: string
}

export { Card }
export default Card
