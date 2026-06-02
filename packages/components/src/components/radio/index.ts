import Radio from './Radio.vue'
import RadioGroup from './RadioGroup.vue'

export type RadioSize = 'large' | 'default' | 'small'
export type RadioTheme = 'radio' | 'button'
export type RadioVariant = 'outline' | 'filled'

export interface RadioOptionObj {
  value?: string | number | boolean
  label?: string
  disabled?: boolean
}

export type RadioOption = string | number | RadioOptionObj

export interface RadioProps {
  modelValue?: string | number | boolean
  value?: string | number | boolean
  label?: string
  disabled?: boolean
  border?: boolean
  size?: RadioSize
  name?: string
}

export interface RadioEmits {
  (e: 'update:modelValue', value: string | number | boolean): void
  (e: 'change', value: string | number | boolean): void
}

export interface RadioGroupProps {
  modelValue?: string | number | boolean
  disabled?: boolean
  size?: RadioSize
  allowUncheck?: boolean
  border?: boolean
  theme?: RadioTheme
  variant?: RadioVariant
  options?: RadioOption[]
  props?: { value?: string; label?: string; disabled?: string }
  name?: string
}

export interface RadioGroupEmits {
  (e: 'update:modelValue', value: string | number | boolean): void
  (e: 'change', value: string | number | boolean): void
}

export { Radio, RadioGroup }
export default Radio
