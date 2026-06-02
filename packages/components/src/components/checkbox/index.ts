import Checkbox from './Checkbox.vue'
import CheckboxGroup from './CheckboxGroup.vue'

export type CheckboxSize = 'large' | 'default' | 'small'
export type CheckboxTheme = 'checkbox' | 'button'
export type CheckboxVariant = 'outline' | 'filled'

export interface CheckboxOption {
  value?: string | number | boolean
  label?: string
  disabled?: boolean
}

export interface CheckboxProps {
  modelValue?: boolean
  value?: string | number | boolean
  label?: string
  disabled?: boolean
  indeterminate?: boolean
  border?: boolean
  size?: CheckboxSize
  name?: string
}

export interface CheckboxEmits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'change', value: boolean): void
}

export interface CheckboxGroupProps {
  modelValue?: (string | number)[]
  disabled?: boolean
  size?: CheckboxSize
  min?: number
  max?: number
  border?: boolean
  theme?: CheckboxTheme
  variant?: CheckboxVariant
  options?: CheckboxOption[]
  props?: { value?: string; label?: string; disabled?: string }
  name?: string
}

export interface CheckboxGroupEmits {
  (e: 'update:modelValue', value: (string | number)[]): void
  (e: 'change', value: (string | number)[]): void
}

export { Checkbox, CheckboxGroup }
export default Checkbox
