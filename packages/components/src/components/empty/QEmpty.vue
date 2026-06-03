<script lang="ts" setup>
import { computed } from 'vue'
import type { EmptyProps } from './index'

defineOptions({ name: 'QEmpty' })

const PRESET_IMAGES: Record<string, string> = {
  empty: "M64 64V41.92c0-5.12 3.84-10.24 9.6-11.52 7.68-1.28 34.24-5.76 54.4-5.76 20.16 0 46.72 4.48 54.4 5.76 5.76 1.28 9.6 6.4 9.6 11.52V64M40 64h176M48 64v112c0 8 6 16 14 18l58 12c4 1 10 1 14 0l58-12c8-2 14-10 14-18V64M96 96h64M96 128h64M96 160h40",
  error: "M128 48c-44.18 0-80 35.82-80 80s35.82 80 80 80 80-35.82 80-80-35.82-80-80-80zm-8 48h16v48h-16V96zm0 64h16v16h-16v-16z",
  network: "M64 128c0-35.35 28.65-64 64-64s64 28.65 64 64-28.65 64-64 64-64-28.65-64-64zm16 0c0 26.51 21.49 48 48 48s48-21.49 48-48-21.49-48-48-48-48 21.49-48 48zm-16 0c0-35.35 28.65-64 64-64M64 128c0-35.35 28.65-64 64-64 35.35 0 64 28.65 64 64M80 96h96",
  search: "M112 64c-26.51 0-48 21.49-48 48s21.49 48 48 48 48-21.49 48-48-21.49-48-48-48zm80 128l-36-36c-6 10-16 20-28 26l36 36c4 4 10 6 16 6s12-2 16-6c8-8 8-20 0-28l-4 2z",
}

const props = withDefaults(defineProps<EmptyProps>(), {
  description: '暂无数据',
  imageSize: 120,
})

const isPreset = computed(() => !props.image || Object.keys(PRESET_IMAGES).includes(props.image))
const isCustomUrl = computed(() => props.image && !isPreset.value)

const imageStyle = computed(() => ({
  width: `${props.imageSize}px`,
  height: `${props.imageSize}px`,
}))
</script>

<template>
  <div class="q-empty">
    <div class="q-empty__image" :style="imageStyle">
      <slot>
        <svg
          v-if="isPreset"
          viewBox="0 0 256 256"
          fill="none"
          stroke="var(--q-text-placeholder, #c0c4cc)"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path :d="PRESET_IMAGES[image || 'empty']" />
        </svg>
        <img v-else-if="isCustomUrl" :src="image" alt="" />
      </slot>
    </div>
    <div class="q-empty__description">
      <slot name="description">{{ description }}</slot>
    </div>
    <div v-if="$slots.action" class="q-empty__action">
      <slot name="action" />
    </div>
  </div>
</template>

<style lang="scss">
@use './empty.scss';
</style>
