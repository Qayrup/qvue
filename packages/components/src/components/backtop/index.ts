import BackTop from './QBackTop.vue'

export interface BackTopProps {
  visibilityHeight?: number
  target?: string
  right?: number
  bottom?: number
}

export interface BackTopEmits {
  (e: 'click'): void
}

export { BackTop }
export default BackTop
