<template>
  <div :class="groupClasses" role="radiogroup" :aria-label="name">
    <template v-if="hasOptions">
      <label
        v-for="(opt, idx) in resolvedOptions"
        :key="resolveValue(opt, idx)"
        :class="optionClasses(opt)"
        :aria-disabled="disabled || resolveDisabled(opt)"
        @click="onOptionClick(opt, idx, $event)"
      >
        <span class="q-radio__input">
          <input
            type="radio"
            class="q-radio__native"
            :checked="isItemSelected(opt)"
            :disabled="disabled || resolveDisabled(opt)"
            :value="resolveValue(opt, idx)"
            @change="onOptionChange(opt, idx)"
          />
          <span class="q-radio__indicator">
            <span v-if="isItemSelected(opt)" class="q-radio__dot" />
          </span>
        </span>
        <span class="q-radio__label">{{ resolveLabel(opt) }}</span>
      </label>
    </template>
    <slot v-else />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, provide, toRef } from 'vue'
import type { RadioGroupProps, RadioGroupEmits, RadioOption } from './index'
import { RADIO_GROUP_KEY } from './composables/useRadioGroup'
import type { RadioGroupContext } from './composables/useRadioGroup'

defineOptions({ name: 'QRadioGroup' })

const props = withDefaults(defineProps<RadioGroupProps>(), {
  disabled: false,
  size: 'default',
  allowUncheck: false,
  border: false,
  theme: 'radio',
  variant: 'outline',
})
const emit = defineEmits<RadioGroupEmits>()

const modelValue = computed({
  get: () => props.modelValue,
  set: (val) => {
    const v = val ?? ''
    emit('update:modelValue', v)
    emit('change', v)
  },
})

function isSelected(val: string | number | boolean): boolean {
  return modelValue.value === val
}

function onSelect(val: string | number | boolean | undefined) {
  modelValue.value = val as any
}

const ctx: RadioGroupContext = {
  modelValue,
  disabled: toRef(props, 'disabled') as any,
  size: toRef(props, 'size') as any,
  border: toRef(props, 'border') as any,
  theme: toRef(props, 'theme') as any,
  allowUncheck: toRef(props, 'allowUncheck') as any,
  onSelect,
  isSelected,
}
provide(RADIO_GROUP_KEY, ctx)

// --- Options resolution ---
const fields = computed(() => ({
  value: props.props?.value ?? 'value',
  label: props.props?.label ?? 'label',
  disabled: props.props?.disabled ?? 'disabled',
}))

const hasOptions = computed(() => Array.isArray(props.options) && props.options.length > 0)

const resolvedOptions = computed<RadioOption[]>(() => props.options ?? [])

function resolveValue(opt: RadioOption, idx: number): string | number {
  if (typeof opt === 'string' || typeof opt === 'number') return opt
  const v = (opt as any)[fields.value.value] ?? opt.value ?? idx
  return typeof v === 'boolean' ? String(v) : v
}

function resolveLabel(opt: RadioOption): string {
  if (typeof opt === 'string' || typeof opt === 'number') return String(opt)
  return (opt as any)[fields.value.label] ?? opt.label ?? ''
}

function resolveDisabled(opt: RadioOption): boolean {
  if (typeof opt === 'string' || typeof opt === 'number') return false
  return (opt as any)[fields.value.disabled] ?? opt.disabled ?? false
}

function isItemSelected(opt: RadioOption): boolean {
  return isSelected(resolveValue(opt, 0))
}

function onOptionClick(opt: RadioOption, idx: number, _e: MouseEvent) {
  if (props.disabled || resolveDisabled(opt)) return
  const val = resolveValue(opt, idx)
  if (props.allowUncheck && isSelected(val)) {
    onSelect(undefined as any)
  }
}

function onOptionChange(opt: RadioOption, idx: number) {
  if (props.disabled || resolveDisabled(opt)) return
  onSelect(resolveValue(opt, idx))
}

// --- Classes ---
const groupClasses = computed(() => [
  'q-radio-group',
  `q-radio-group--${props.size}`,
  {
    'q-radio-group--button': props.theme === 'button',
    [`q-radio-group--${props.variant}`]: props.theme === 'button',
  },
])

function optionClasses(opt: RadioOption) {
  return [
    'q-radio',
    `q-radio--${props.size}`,
    {
      'is-checked': isItemSelected(opt),
      'is-disabled': props.disabled || resolveDisabled(opt),
      'is-border': props.border,
      'q-radio--button': props.theme === 'button',
    },
  ]
}
</script>

<style lang="scss">
@use './radio.scss';
</style>
