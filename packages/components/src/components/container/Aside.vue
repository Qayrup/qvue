<script lang="ts" setup>
import { computed } from 'vue'
import type { AsideProps } from './index'

defineOptions({ name: 'QAside' })

const props = withDefaults(defineProps<AsideProps>(), {
  width: '300px',
  tag: 'aside',
})

const asideStyle = computed<Record<string, any>>(() => ({
  width: props.width,
  flexShrink: '0',
  overflow: 'auto',
}))
</script>

<template>
  <component :is="tag" class="q-aside" :style="asideStyle">
    <slot />
  </component>
</template>

<style lang="scss">
@use './container.scss';
</style>
