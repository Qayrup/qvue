<template>
  <div :class="groupClasses" role="group" :aria-label="name">
    <template v-if="hasOptions">
      <label
        v-for="(opt, idx) in resolvedOptions"
        :key="resolveValue(opt, idx)"
        :class="optionClasses(opt)"
        :aria-disabled="resolveDisabled(opt)"
      >
        <span class="q-checkbox__input">
          <input
            type="checkbox"
            class="q-checkbox__native"
            :checked="isItemChecked(opt)"
            :disabled="disabled || resolveDisabled(opt)"
            :value="resolveValue(opt, idx)"
            @change="onOptionChange(opt, $event)"
          />
          <span class="q-checkbox__indicator">
            <svg v-if="isItemChecked(opt)" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
          </span>
        </span>
        <span class="q-checkbox__label">{{ resolveLabel(opt) }}</span>
      </label>
    </template>
    <slot v-else />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, provide, toRef } from 'vue'
import type { CheckboxGroupProps, CheckboxGroupEmits, CheckboxOption } from './index'
import { CHECKBOX_GROUP_KEY } from './composables/useCheckboxGroup'
import type { CheckboxGroupContext } from './composables/useCheckboxGroup'

defineOptions({ name: 'QCheckboxGroup' })

const props = withDefaults(defineProps<CheckboxGroupProps>(), {
  disabled: false,
  size: 'default',
  border: false,
  theme: 'checkbox',
  variant: 'outline',
})
const emit = defineEmits<CheckboxGroupEmits>()

const modelValue = computed({
  get: () => props.modelValue ?? [],
  set: (val) => emit('update:modelValue', val),
})

function isChecked(val: string | number): boolean {
  return modelValue.value.includes(val)
}

function onCheck(val: string | number, checked: boolean) {
  let next = modelValue.value.slice()
  if (checked) {
    if (props.max !== undefined && next.length >= props.max) return
    if (!next.includes(val)) next.push(val)
  } else {
    if (props.min !== undefined && next.length <= props.min) return
    next = next.filter(v => v !== val)
  }
  modelValue.value = next
  emit('change', next)
}

const ctx: CheckboxGroupContext = {
  modelValue,
  disabled: toRef(props, 'disabled') as any,
  size: toRef(props, 'size') as any,
  border: toRef(props, 'border') as any,
  theme: toRef(props, 'theme') as any,
  min: toRef(props, 'min') as any,
  max: toRef(props, 'max') as any,
  onCheck,
  isChecked,
}
provide(CHECKBOX_GROUP_KEY, ctx)

// --- Options resolution ---
const fields = computed(() => ({
  value: props.props?.value ?? 'value',
  label: props.props?.label ?? 'label',
  disabled: props.props?.disabled ?? 'disabled',
}))

const hasOptions = computed(() => Array.isArray(props.options) && props.options.length > 0)

const resolvedOptions = computed<CheckboxOption[]>(() => props.options ?? [])

function resolveValue(opt: CheckboxOption, idx: number): string | number {
  return (opt as any)[fields.value.value] ?? opt.value ?? `${idx}`
}

function resolveLabel(opt: CheckboxOption): string {
  return (opt as any)[fields.value.label] ?? opt.label ?? ''
}

function resolveDisabled(opt: CheckboxOption): boolean {
  return (opt as any)[fields.value.disabled] ?? opt.disabled ?? false
}

function isItemChecked(opt: CheckboxOption): boolean {
  return isChecked(resolveValue(opt, 0))
}

function onOptionChange(opt: CheckboxOption, e: Event) {
  const target = e.target as HTMLInputElement
  onCheck(resolveValue(opt, 0), target.checked)
}

// --- Classes ---
const groupClasses = computed(() => [
  'q-checkbox-group',
  `q-checkbox-group--${props.size}`,
  {
    'q-checkbox-group--button': props.theme === 'button',
    [`q-checkbox-group--${props.variant}`]: props.theme === 'button',
  },
])

function optionClasses(opt: CheckboxOption) {
  return [
    'q-checkbox',
    `q-checkbox--${props.size}`,
    {
      'is-checked': isItemChecked(opt),
      'is-disabled': props.disabled || resolveDisabled(opt),
      'is-border': props.border,
      'q-checkbox--button': props.theme === 'button',
    },
  ]
}
</script>

<style lang="scss">
@use './checkbox.scss';
</style>
