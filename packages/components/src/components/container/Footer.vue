<script lang="ts" setup>
import { computed } from 'vue'
import type { FooterProps } from './index'

defineOptions({ name: 'QFooter' })

const props = withDefaults(defineProps<FooterProps>(), {
  height: '60px',
  tag: 'footer',
})

const footerStyle = computed<Record<string, any>>(() => ({
  height: props.height,
  flexShrink: '0',
}))
</script>

<template>
  <component :is="tag" class="q-footer" :style="footerStyle">
    <slot />
  </component>
</template>

<style lang="scss">
@use './container.scss';
</style>
