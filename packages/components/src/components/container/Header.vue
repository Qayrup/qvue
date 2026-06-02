<script lang="ts" setup>
import { computed } from 'vue'
import type { HeaderProps } from './index'
import { useContainerContext } from './composables/useContainer'

defineOptions({ name: 'QHeader' })

const props = withDefaults(defineProps<HeaderProps>(), {
  height: '60px',
  tag: 'header',
})

const container = useContainerContext()

const headerStyle = computed<Record<string, any>>(() => {
  const s: Record<string, any> = {
    height: props.height,
    flexShrink: '0',
  }
  return s
})
</script>

<template>
  <component :is="tag" class="q-header" :style="headerStyle">
    <slot />
  </component>
</template>

<style lang="scss">
@use './container.scss';
</style>
