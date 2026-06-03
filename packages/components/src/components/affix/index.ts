import Affix from './QAffix.vue'

export interface AffixProps {
  offsetTop?: number
  offsetBottom?: number
  target?: string
  position?: 'top' | 'bottom'
}

export interface AffixEmits {
  (e: 'change', fixed: boolean): void
}

export { Affix }
export default Affix
