<script lang="ts" setup>
import { computed } from 'vue'
import type { DividerProps } from './index'

defineOptions({ name: 'QDivider' })

const props = withDefaults(defineProps<DividerProps>(), {
  direction: 'horizontal',
  contentPosition: 'center',
})

const classes = computed(() => [
  'q-divider',
  `q-divider--${props.direction}`,
  `q-divider--${props.contentPosition}`,
  { 'is-dashed': props.dashed },
])
</script>

<template>
  <div :class="classes" role="separator">
    <span v-if="$slots.default" class="q-divider__text">
      <slot />
    </span>
  </div>
</template>

<style lang="scss">
@use './divider.scss';
</style>
