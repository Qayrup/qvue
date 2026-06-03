import Collapse from './QCollapse.vue'
import CollapseItem from './QCollapseItem.vue'

export interface CollapseProps {
  modelValue?: string | number | Array<string | number>
  accordion?: boolean
}

export interface CollapseEmits {
  (e: 'update:modelValue', value: string | number | Array<string | number>): void
  (e: 'change', value: string | number | Array<string | number>): void
}

export interface CollapseItemProps {
  title?: string
  name: string | number
  disabled?: boolean
}

export { Collapse, CollapseItem }
export default Collapse
