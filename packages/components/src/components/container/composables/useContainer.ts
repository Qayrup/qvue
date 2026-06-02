import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface ContainerContext {
  direction: Ref<'horizontal' | 'vertical'>
}

export const CONTAINER_KEY: InjectionKey<ContainerContext> = Symbol('q-container')

export function useContainerContext(): ContainerContext | null {
  return inject(CONTAINER_KEY, null)
}
