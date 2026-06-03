<script lang="ts" setup>
import { computed } from 'vue'
import type { CardProps } from './index'

defineOptions({ name: 'QCard' })

const props = withDefaults(defineProps<CardProps>(), {
  shadow: 'never',
  border: true,
  tag: 'div',
})

const classes = computed(() => [
  'q-card',
  `q-card--shadow-${props.shadow}`,
  { 'is-borderless': !props.border },
])
</script>

<template>
  <component :is="tag" :class="classes">
    <div v-if="$slots.cover" class="q-card__cover">
      <slot name="cover" />
    </div>
    <div v-if="$slots.header" class="q-card__header">
      <slot name="header" />
    </div>
    <div class="q-card__body">
      <slot />
    </div>
    <div v-if="$slots.actions" class="q-card__actions">
      <slot name="actions" />
    </div>
    <div v-if="$slots.footer" class="q-card__footer">
      <slot name="footer" />
    </div>
  </component>
</template>

<style lang="scss">
@use './card.scss';
</style>
