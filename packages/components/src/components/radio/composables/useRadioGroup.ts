import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface RadioGroupContext {
  modelValue: Ref<string | number | boolean | undefined>
  disabled: Ref<boolean>
  size: Ref<'large' | 'default' | 'small'>
  border: Ref<boolean>
  theme: Ref<'radio' | 'button'>
  allowUncheck: Ref<boolean>
  onSelect: (value: string | number | boolean | undefined) => void
  isSelected: (value: string | number | boolean) => boolean
}

export const RADIO_GROUP_KEY: InjectionKey<RadioGroupContext> = Symbol('q-radio-group')

export function useRadioGroupContext(): RadioGroupContext | null {
  return inject(RADIO_GROUP_KEY, null)
}
