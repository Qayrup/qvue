<template>
  <label
    :class="radioClasses"
    :aria-disabled="isDisabled"
  >
    <span class="q-radio__input">
      <input
        type="radio"
        class="q-radio__native"
        :checked="isSelected"
        :disabled="isDisabled"
        :name="name"
        :value="effectiveValue"
        @change="onChange"
      />
      <span class="q-radio__indicator">
        <span v-if="isSelected" class="q-radio__dot" />
      </span>
    </span>
    <span v-if="$slots.default || label" class="q-radio__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { RadioProps, RadioEmits } from './index'
import { useRadioGroupContext } from './composables/useRadioGroup'

defineOptions({ name: 'QRadio' })

const props = withDefaults(defineProps<RadioProps>(), {
  disabled: false,
  border: false,
  size: 'default',
})

const emit = defineEmits<RadioEmits>()

const group = useRadioGroupContext()

const isDisabled = computed(() => group?.disabled.value ?? props.disabled)
const isBorder = computed(() => group?.border.value ?? props.border)
const sizeClass = computed(() => group?.size.value ?? props.size)

const effectiveValue = computed(() => {
  return props.value ?? props.label ?? true
})

const isSelected = computed(() => {
  if (group) {
    return group.isSelected(effectiveValue.value as string | number | boolean)
  }
  return props.modelValue === effectiveValue.value
})

function onChange() {
  if (isDisabled.value) return

  if (group) {
    // Handle allowUncheck
    if (group.allowUncheck.value && isSelected.value) {
      group.onSelect(undefined)
      return
    }
    group.onSelect(effectiveValue.value as string | number | boolean)
  } else {
    emit('update:modelValue', effectiveValue.value as string | number | boolean)
    emit('change', effectiveValue.value as string | number | boolean)
  }
}

const radioClasses = computed(() => [
  'q-radio',
  `q-radio--${sizeClass.value}`,
  {
    'is-checked': isSelected.value,
    'is-disabled': isDisabled.value,
    'is-border': isBorder.value,
    'q-radio--button': group?.theme.value === 'button',
  },
])
</script>

<style lang="scss">
@use './radio.scss';
</style>
