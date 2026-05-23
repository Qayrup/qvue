<template>
  <button
    :class="buttonClasses"
    :disabled="disabled || loading"
    :type="nativeType"
    @click="handleClick"
  >
    <span v-if="loading" class="q-button__loading-icon">
      <slot name="loading">
        <svg class="q-button__spinner" viewBox="0 0 50 50" width="1em" height="1em">
          <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="31.4 31.4" />
        </svg>
      </slot>
    </span>
    <span v-if="icon && !loading" class="q-button__icon">
      <slot name="icon">
        <component :is="icon" />
      </slot>
    </span>
    <span v-if="$slots.default" class="q-button__text">
      <slot />
    </span>
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { ButtonProps, ButtonEmits } from './index'

defineOptions({ name: 'QButton' })

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'default',
  size: 'default',
  nativeType: 'button',
  disabled: false,
  loading: false,
  round: false,
  circle: false,
  plain: false,
  text: false,
})

const emit = defineEmits<ButtonEmits>()

const buttonClasses = computed(() => [
  'q-button',
  `q-button--${props.type}`,
  `q-button--${props.size}`,
  {
    'is-disabled': props.disabled || props.loading,
    'is-loading': props.loading,
    'is-round': props.round,
    'is-circle': props.circle,
    'is-plain': props.plain,
    'is-text': props.text,
  },
])

function handleClick(e: MouseEvent) {
  if (props.disabled || props.loading) return
  emit('click', e)
}
</script>

<style lang="scss">
@use './button.scss';
</style>
