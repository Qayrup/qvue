<template>
  <label
    :class="checkboxClasses"
    :aria-disabled="isDisabled"
  >
    <span class="q-checkbox__input" :class="{ 'is-indeterminate': indeterminate }">
      <input
        type="checkbox"
        class="q-checkbox__native"
        :checked="isChecked"
        :disabled="isDisabled"
        :name="name"
        :value="effectiveValue"
        @change="onChange"
      />
      <span class="q-checkbox__indicator">
        <svg v-if="isChecked && !indeterminate" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
        </svg>
        <svg v-else-if="indeterminate" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
          <path d="M19 13H5v-2h14v2z" />
        </svg>
      </span>
    </span>
    <span v-if="$slots.default || label" class="q-checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { CheckboxProps, CheckboxEmits } from './index'
import { useCheckboxGroupContext } from './composables/useCheckboxGroup'

defineOptions({ name: 'QCheckbox' })

const props = withDefaults(defineProps<CheckboxProps>(), {
  disabled: false,
  indeterminate: false,
  border: false,
  size: 'default',
})

const emit = defineEmits<CheckboxEmits>()

const group = useCheckboxGroupContext()

const isDisabled = computed(() => group?.disabled.value ?? props.disabled)
const isBorder = computed(() => group?.border.value ?? props.border)
const sizeClass = computed(() => group?.size.value ?? props.size)

const effectiveValue = computed(() => {
  // When in group, value is required. Standalone, use label as fallback.
  return props.value ?? props.label ?? true
})

const isChecked = computed(() => {
  if (group) {
    return group.isChecked(effectiveValue.value as string | number)
  }
  return props.modelValue ?? false
})

function onChange(e: Event) {
  const target = e.target as HTMLInputElement
  const checked = target.checked

  if (group) {
    group.onCheck(effectiveValue.value as string | number, checked)
  } else {
    emit('update:modelValue', checked)
    emit('change', checked)
  }
}

const checkboxClasses = computed(() => [
  'q-checkbox',
  `q-checkbox--${sizeClass.value}`,
  {
    'is-checked': isChecked.value,
    'is-indeterminate': props.indeterminate,
    'is-disabled': isDisabled.value,
    'is-border': isBorder.value,
    'q-checkbox--button': group?.theme.value === 'button',
  },
])
</script>

<style lang="scss">
@use './checkbox.scss';
</style>
