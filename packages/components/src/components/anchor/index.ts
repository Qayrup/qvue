import Anchor from './QAnchor.vue'

export interface AnchorItem {
  key: string
  href: string
  title: string
  children?: AnchorItem[]
}

export interface AnchorProps {
  items?: AnchorItem[]
  offsetTop?: number
  container?: string
  bound?: number
}

export interface AnchorEmits {
  (e: 'click', item: AnchorItem): void
  (e: 'change', key: string): void
}

export { Anchor }
export default Anchor
