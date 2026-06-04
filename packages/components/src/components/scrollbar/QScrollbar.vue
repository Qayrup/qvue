<script lang="ts" setup>
import { computed, type CSSProperties } from 'vue'
import type { ScrollbarProps } from './index'
import { toPx } from '../../composables/toPx'

defineOptions({ name: 'QScrollbar' })

const props = withDefaults(defineProps<ScrollbarProps>(), {
  mode: 'hover',
  tag: 'div',
})

const wrapperStyle = computed<CSSProperties>(() => {
  const style: CSSProperties = {}
  const h = toPx(props.height)
  const mh = toPx(props.maxHeight)
  if (h) style.height = h
  if (mh) style.maxHeight = mh
  if (!h && !mh) {
    style.height = '100%'
  }
  return style
})
</script>

<template>
  <component
    :is="tag"
    :class="['q-scrollbar', `q-scrollbar--${mode}`]"
    :style="wrapperStyle"
  >
    <slot />
  </component>
</template>

<style lang="scss">
@use './scrollbar.scss';
</style>
