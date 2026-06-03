<script lang="ts" setup>
import { computed, provide, ref, watch } from 'vue'
import type { CollapseProps, CollapseEmits } from './index'
import { COLLAPSE_KEY } from './composables/useCollapse'

defineOptions({ name: 'QCollapse' })

const props = withDefaults(defineProps<CollapseProps>(), {
  accordion: false,
})
const emit = defineEmits<CollapseEmits>()

function normalize(val: string | number | Array<string | number> | undefined): Array<string | number> {
  if (val === undefined) return []
  if (Array.isArray(val)) return val
  return [val]
}

const activeNames = ref<Array<string | number>>(normalize(props.modelValue))

watch(() => props.modelValue, (val) => {
  activeNames.value = normalize(val)
})

function toggleItem(name: string | number) {
  const idx = activeNames.value.indexOf(name)
  if (idx > -1) {
    if (props.accordion) {
      activeNames.value = []
    } else {
      activeNames.value.splice(idx, 1)
    }
  } else {
    if (props.accordion) {
      activeNames.value = [name]
    } else {
      activeNames.value.push(name)
    }
  }
  const emitVal = props.accordion ? activeNames.value[0] ?? '' : [...activeNames.value]
  emit('update:modelValue', emitVal)
  emit('change', emitVal)
}

provide(COLLAPSE_KEY, {
  activeNames,
  accordion: props.accordion,
  toggleItem,
})
</script>

<template>
  <div class="q-collapse">
    <slot />
  </div>
</template>

<style lang="scss">
@use './collapse.scss';
</style>
