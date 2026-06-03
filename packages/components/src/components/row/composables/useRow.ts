import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface RowContext {
  gutter: Ref<[number, number]>
}

export const ROW_KEY: InjectionKey<RowContext> = Symbol('q-row')

export function useRowContext(): RowContext | null {
  return inject(ROW_KEY, null)
}
