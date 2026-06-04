<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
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
const wasActive = ref(false)

watch(isActive, (val) => {
  if (val) wasActive.value = true
}, { immediate: true })

const showContent = computed(() => {
  if (!tabs?.lazy.value) return true
  return wasActive.value
})
</script>

<template>
  <div
    v-show="isActive"
    :class="['q-tab-pane', { 'is-active': isActive }]"
    role="tabpanel"
  >
    <slot v-if="showContent" />
  </div>
</template>

<style lang="scss">
@use './tabs.scss';
</style>
