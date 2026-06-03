<script lang="ts" setup>
import { computed, type CSSProperties } from 'vue'
import type { SkeletonProps } from './index'

defineOptions({ name: 'QSkeleton' })

const props = withDefaults(defineProps<SkeletonProps>(), {
  loading: true,
  animated: false,
  variant: 'text',
  rows: 3,
  tag: 'div',
})

const toPx = (val: string | number | undefined): string | undefined => {
  if (val === undefined) return undefined
  return typeof val === 'number' ? `${val}px` : val
}

const itemStyle = computed<CSSProperties>(() => ({
  width: toPx(props.width),
  height: toPx(props.height),
}))

const rows = computed(() => Math.max(1, props.rows ?? 3))
</script>

<template>
  <component :is="tag" v-if="loading" :class="['q-skeleton', { 'is-animated': animated }]">
    <template v-if="variant === 'text'">
      <div
        v-for="i in rows"
        :key="i"
        class="q-skeleton__item q-skeleton__item--text"
        :style="{ ...itemStyle, width: i === rows ? '60%' : itemStyle.width }"
      />
    </template>
    <div v-else :class="[`q-skeleton__item`, `q-skeleton__item--${variant}`]" :style="itemStyle" />
  </component>
  <slot v-else />
</template>

<style lang="scss">
@use './skeleton.scss';
</style>
