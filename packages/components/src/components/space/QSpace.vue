<script lang="ts" setup>
import { computed, type CSSProperties } from 'vue'
import type { SpaceProps } from './index'

defineOptions({ name: 'QSpace' })

const SIZE_MAP: Record<string, number> = {
  small: 8,
  medium: 16,
  large: 24,
}

const ALIGN_MAP: Record<string, string> = {
  start: 'flex-start',
  end: 'flex-end',
  center: 'center',
  baseline: 'baseline',
  stretch: 'stretch',
}

const props = withDefaults(defineProps<SpaceProps>(), {
  direction: 'horizontal',
  tag: 'div',
})

const spaceStyle = computed<CSSProperties>(() => {
  const style: CSSProperties = {
    flexDirection: props.direction === 'vertical' ? 'column' : 'row',
  }

  if (props.size !== undefined) {
    if (typeof props.size === 'number') {
      style.gap = `${props.size}px`
    } else if (Array.isArray(props.size)) {
      style.gap = `${props.size[1]}px ${props.size[0]}px`
    } else {
      const px = SIZE_MAP[props.size] ?? 16
      style.gap = `${px}px`
    }
  }

  if (props.wrap) style.flexWrap = 'wrap'
  if (props.align) style.alignItems = ALIGN_MAP[props.align]

  return style
})
</script>

<template>
  <component :is="tag" class="q-space" :style="spaceStyle">
    <slot />
  </component>
</template>

<style lang="scss">
@use './space.scss';
</style>
