<script lang="ts" setup>
import { computed, onMounted, onUnmounted } from 'vue'
import type { TabPaneProps } from './index'
import { useTabsContext } from './composables/useTabs'

defineOptions({ name: 'QTabPane' })

const props = withDefaults(defineProps<TabPaneProps>(), {
  lazy: false,
})

const tabs = useTabsContext()

onMounted(() => {
  tabs?.addPane({
    name: props.name,
    label: props.label ?? '',
    disabled: props.disabled ?? false,
    closable: props.closable ?? false,
  })
})

onUnmounted(() => {
  tabs?.removePane(props.name)
})

const isActive = computed(() => tabs?.activeName.value === props.name)
const shouldRender = computed(() => {
  if (!tabs) return true
  if (!tabs.lazy.value) return true
  // When lazy and was never active, only render if it's currently active
  if (isActive.value) return true
  // Keep previously rendered content alive
  return isActive.value
})

// Track if this pane was ever rendered (for lazy mode)
const everRendered = computed(() => {
  if (!tabs?.lazy.value) return true
  return isActive.value
})
</script>

<template>
  <div
    v-show="isActive"
    :class="['q-tab-pane', { 'is-active': isActive }]"
    role="tabpanel"
  >
    <slot v-if="everRendered" />
  </div>
</template>

<style lang="scss">
@use './tabs.scss';
</style>
