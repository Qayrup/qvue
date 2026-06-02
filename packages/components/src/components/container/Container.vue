<script lang="ts" setup>
import { computed, useSlots, provide } from 'vue'
import type { ContainerProps } from './index'
import { CONTAINER_KEY } from './composables/useContainer'

defineOptions({ name: 'QContainer' })

const props = withDefaults(defineProps<ContainerProps>(), {
  direction: undefined,
  tag: 'section',
})

const slots = useSlots()

const computedDirection = computed<'horizontal' | 'vertical'>(() => {
  if (props.direction) return props.direction
  const children = slots.default?.() ?? []
  const hasVerticalChild = children.some(vnode => {
    const name = (vnode.type as any)?.name
    return name === 'QHeader' || name === 'QFooter'
  })
  return hasVerticalChild ? 'vertical' : 'horizontal'
})

provide(CONTAINER_KEY, {
  direction: computedDirection,
})

const containerClasses = computed(() => [
  'q-container',
  `is-${computedDirection.value}`,
])

const containerStyle = computed(() => ({
  flexDirection: computedDirection.value === 'vertical' ? 'column' : 'row',
}))
</script>

<template>
  <component :is="tag" :class="containerClasses" :style="containerStyle">
    <slot />
  </component>
</template>

<style lang="scss">
@use './container.scss';
</style>
