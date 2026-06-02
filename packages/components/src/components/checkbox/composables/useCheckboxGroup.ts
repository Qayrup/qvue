import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface CheckboxGroupContext {
  modelValue: Ref<(string | number)[]>
  disabled: Ref<boolean>
  size: Ref<'large' | 'default' | 'small'>
  border: Ref<boolean>
  theme: Ref<'checkbox' | 'button'>
  min: Ref<number | undefined>
  max: Ref<number | undefined>
  onCheck: (value: string | number, checked: boolean) => void
  isChecked: (value: string | number) => boolean
}

export const CHECKBOX_GROUP_KEY: InjectionKey<CheckboxGroupContext> = Symbol('q-checkbox-group')

export function useCheckboxGroupContext(): CheckboxGroupContext | null {
  return inject(CHECKBOX_GROUP_KEY, null)
}
