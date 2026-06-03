<script lang="ts" setup>
import { computed, inject, type CSSProperties } from 'vue'
import type { ColProps, ColResponsiveProps, ColResponsiveValue } from './index'
import { ROW_KEY } from '../row/composables/useRow'

defineOptions({ name: 'QCol' })

const BREAKPOINTS = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'] as const
type BP = (typeof BREAKPOINTS)[number]

const props = withDefaults(defineProps<ColProps>(), {
  tag: 'div',
})

const rowContext = inject(ROW_KEY, null)

function parseResponsive(val: ColResponsiveValue): ColResponsiveProps {
  if (typeof val === 'number') return { span: val }
  return val
}

function genClass(bp: string, key: string, val: number): string {
  if (bp === 'xs') return `q-col-${key}-${val}`
  return `q-col-${bp}-${key}-${val}`
}

const classes = computed(() => {
  const cls: string[] = ['q-col']

  // Base props (non-responsive)
  if (props.span !== undefined) cls.push(`q-col-span-${props.span}`)
  if (props.offset !== undefined) cls.push(`q-col-offset-${props.offset}`)
  if (props.push !== undefined) cls.push(`q-col-push-${props.push}`)
  if (props.pull !== undefined) cls.push(`q-col-pull-${props.pull}`)

  // Responsive props
  for (const bp of BREAKPOINTS) {
    const val = props[bp]
    if (val !== undefined) {
      const r = parseResponsive(val)
      if (r.span !== undefined) cls.push(genClass(bp, 'span', r.span))
      if (r.offset !== undefined) cls.push(genClass(bp, 'offset', r.offset))
      if (r.push !== undefined) cls.push(genClass(bp, 'push', r.push))
      if (r.pull !== undefined) cls.push(genClass(bp, 'pull', r.pull))
    }
  }

  return cls
})

const colStyle = computed<CSSProperties>(() => {
  const style: CSSProperties = {}
  if (rowContext) {
    const [h, v] = rowContext.gutter.value
    if (h > 0) {
      style.paddingLeft = `${h / 2}px`
      style.paddingRight = `${h / 2}px`
    }
    if (v > 0) {
      style.paddingTop = `${v / 2}px`
      style.paddingBottom = `${v / 2}px`
    }
  }
  return style
})
</script>

<template>
  <component :is="tag" :class="classes" :style="colStyle">
    <slot />
  </component>
</template>

<style lang="scss">
@use './col.scss';
</style>
