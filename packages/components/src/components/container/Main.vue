<script lang="ts" setup>
import type { MainProps } from './index'

defineOptions({ name: 'QMain' })

withDefaults(defineProps<MainProps>(), {
  tag: 'main',
})
</script>

<template>
  <component :is="tag" class="q-main">
    <slot />
  </component>
</template>

<style lang="scss">
@use './container.scss';
</style>
