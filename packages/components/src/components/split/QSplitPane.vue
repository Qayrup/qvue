<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref, watch, type StyleValue } from 'vue'
import type { SplitPaneProps, SplitPaneEmits } from './index'
import { useSplitContext } from './composables/useSplit'

defineOptions({ name: 'QSplitPane' })

const props = withDefaults(defineProps<SplitPaneProps>(), {
  min: 0,
  max: 0,
})
const emit = defineEmits<SplitPaneEmits>()

const split = useSplitContext()
const elRef = ref<HTMLElement | null>(null)
const size = ref<number | null>(typeof props.size === 'number' ? props.size : null)
const collapsed = ref(props.collapsed ?? false)

watch(() => props.collapsed, (val) => {
  collapsed.value = val ?? false
})

if (split) {
  onMounted(() => {
    const idx = split.panes.value.length
    split.registerPane({
      index: idx,
      size,
      min: () => props.min ?? 0,
      max: () => props.max ?? 0,
      collapsible: () => props.collapsible ?? false,
      collapsed,
      el: elRef,
    })
  })

  onUnmounted(() => {
    const idx = split.panes.value.findIndex(p => p.el === elRef)
    if (idx > -1) split.unregisterPane(split.panes.value[idx].index)
  })
}

function toggleCollapse() {
  collapsed.value = !collapsed.value
  emit('update:collapsed', collapsed.value)
  if (collapsed.value) {
    emit('collapse')
  } else {
    emit('expand')
  }
}

const isHorizontal = computed(() => split?.direction.value === 'horizontal')

const paneStyle = computed<StyleValue>(() => {
  if (collapsed.value) {
    return { flexBasis: '0', flexShrink: 0, overflow: 'hidden' }
  }
  if (size.value !== null) {
    return { flexBasis: `${size.value}px`, flexShrink: 0 }
  }
  return { flex: 1, minWidth: 0 }
})
</script>

<template>
  <div ref="elRef" :class="['q-split-pane', { 'is-collapsed': collapsed }]" :style="paneStyle">
    <div v-show="!collapsed" class="q-split-pane__inner">
      <slot />
    </div>
    <button
      v-if="collapsible || props.collapsible"
      class="q-split-pane__collapse-btn"
      type="button"
      @click="toggleCollapse"
    >
      <svg viewBox="0 0 16 16" width="14" height="14">
        <path
          v-if="isHorizontal"
          :d="collapsed ? 'M10 3l-5 5 5 5' : 'M6 3l5 5-5 5'"
          stroke="currentColor" stroke-width="1.5" fill="none"
          stroke-linecap="round" stroke-linejoin="round"
        />
        <path
          v-else
          :d="collapsed ? 'M3 6l5 5 5-5' : 'M3 10l5-5 5 5'"
          stroke="currentColor" stroke-width="1.5" fill="none"
          stroke-linecap="round" stroke-linejoin="round"
        />
      </svg>
    </button>
  </div>
</template>

<style lang="scss">
@use './split.scss';
</style>
