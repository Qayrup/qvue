<script lang="ts" setup>
import { computed, provide, type CSSProperties } from 'vue'
import type { RowProps, GutterValue } from './index'
import { ROW_KEY } from './composables/useRow'

defineOptions({ name: 'QRow' })

const ALIGN_MAP: Record<string, string> = {
  top: 'flex-start',
  middle: 'center',
  bottom: 'flex-end',
  stretch: 'stretch',
}

const JUSTIFY_MAP: Record<string, string> = {
  start: 'flex-start',
  end: 'flex-end',
  center: 'center',
  'space-around': 'space-around',
  'space-between': 'space-between',
  'space-evenly': 'space-evenly',
}

const props = withDefaults(defineProps<RowProps>(), {
  tag: 'div',
})

function resolveGutter(): [number, number] {
  const g = props.gutter
  if (g === undefined) return [0, 0]
  if (typeof g === 'number') return [g, 0]
  if (Array.isArray(g) && g.length === 2 && typeof g[0] === 'number') {
    return g as [number, number]
  }
  if (Array.isArray(g) && g.length > 0 && typeof g[0] === 'object') {
    // Responsive breakpoints: SSR/default to first breakpoint value
    const first = g[0]
    if (typeof first.value === 'number') return [first.value, 0]
    return first.value as [number, number]
  }
  return [0, 0]
}

const currentGutter = computed<[number, number]>(() => resolveGutter())

provide(ROW_KEY, { gutter: currentGutter })

const rowStyle = computed<CSSProperties>(() => {
  const [h, v] = currentGutter.value
  const style: CSSProperties = {}
  if (h > 0) {
    style.marginLeft = `${-h / 2}px`
    style.marginRight = `${-h / 2}px`
  }
  if (v > 0) {
    style.rowGap = `${v}px`
  }
  if (props.justify) {
    style.justifyContent = JUSTIFY_MAP[props.justify]
  }
  if (props.align) {
    style.alignItems = ALIGN_MAP[props.align]
  }
  return style
})
</script>

<template>
  <component :is="tag" class="q-row" :style="rowStyle">
    <slot />
  </component>
</template>

<style lang="scss">
@use './row.scss';
</style>
