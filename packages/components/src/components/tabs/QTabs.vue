<script lang="ts" setup>
import { computed, provide, ref, nextTick, watch, onMounted } from 'vue'
import type { TabsProps, TabsEmits, TabPaneData } from './index'
import { TABS_KEY } from './composables/useTabs'

defineOptions({ name: 'QTabs' })

const props = withDefaults(defineProps<TabsProps>(), {
  type: 'line',
  tabPosition: 'top',
})
const emit = defineEmits<TabsEmits>()

const activeName = ref<string | number>(props.modelValue ?? '')
const panes = ref<TabPaneData[]>([])

const navRef = ref<HTMLElement | null>(null)
const tabRefs: Record<string, HTMLElement | null> = {}
const indicatorStyle = ref<Record<string, string>>({})

function addPane(pane: TabPaneData) {
  const exists = panes.value.find(p => p.name === pane.name)
  if (exists) return
  panes.value.push(pane)
  if (!activeName.value && panes.value.length > 0) {
    const first = panes.value.find(p => !p.disabled)
    if (first) {
      activeName.value = first.name
      emit('update:modelValue', first.name)
    }
  }
}

function removePane(name: string | number) {
  const idx = panes.value.findIndex(p => p.name === name)
  if (idx > -1) {
    panes.value.splice(idx, 1)
    delete tabRefs[String(name)]
    if (activeName.value === name && panes.value.length > 0) {
      const target = panes.value[Math.min(idx, panes.value.length - 1)]
      if (target && !target.disabled) {
        activeName.value = target.name
        emit('update:modelValue', target.name)
      }
    }
  }
}

async function setActive(name: string | number) {
  const pane = panes.value.find(p => p.name === name)
  if (!pane || pane.disabled) return

  if (props.beforeLeave && activeName.value !== name) {
    try {
      const ok = await props.beforeLeave(activeName.value, name)
      if (!ok) return
    } catch (_e) {
      return
    }
  }

  activeName.value = name
  emit('update:modelValue', name)
  emit('tab-click', { name, label: pane.label })
  void nextTick(() => updateIndicator())
}

watch(() => props.modelValue, (val) => {
  if (val !== undefined && val !== activeName.value) {
    activeName.value = val
    void nextTick(() => updateIndicator())
  }
})

function updateIndicator() {
  if (!navRef.value || props.type !== 'line') return
  const el = tabRefs[String(activeName.value)]
  if (!el) {
    indicatorStyle.value = { display: 'none' }
    return
  }
  const isVertical = props.tabPosition === 'left' || props.tabPosition === 'right'
  const rect = el.getBoundingClientRect()
  const parentRect = navRef.value.getBoundingClientRect()
  if (isVertical) {
    indicatorStyle.value = {
      top: `${rect.top - parentRect.top}px`,
      height: `${el.offsetHeight}px`,
      display: '',
    }
  } else {
    indicatorStyle.value = {
      left: `${rect.left - parentRect.left}px`,
      width: `${el.offsetWidth}px`,
      display: '',
    }
  }
}

onMounted(() => {
  void nextTick(() => updateIndicator())
})

const classes = computed(() => [
  'q-tabs',
  `q-tabs--${props.type}`,
  `q-tabs--${props.tabPosition}`,
  { 'is-addable': props.addable },
])

provide(TABS_KEY, {
  activeName,
  type: computed(() => props.type),
  tabPosition: computed(() => props.tabPosition),
  closable: computed(() => props.closable),
  addable: computed(() => props.addable),
  lazy: computed(() => props.lazy ?? false),
  panes,
  addPane,
  removePane,
  setActive,
})

function handleAdd() {
  emit('tab-add')
}
</script>

<template>
  <div :class="classes">
    <div ref="navRef" class="q-tabs__nav">
      <button
        v-for="pane in panes"
        :key="pane.name"
        :ref="(el) => { tabRefs[String(pane.name)] = el as HTMLElement | null }"
        :class="[
          'q-tabs__tab',
          { 'is-active': activeName === pane.name, 'is-disabled': pane.disabled },
        ]"
        role="tab"
        :aria-selected="activeName === pane.name"
        :aria-disabled="pane.disabled"
        @click="setActive(pane.name)"
      >
        <span class="q-tabs__tab-label">{{ pane.label }}</span>
        <span
          v-if="(closable || pane.closable) && !pane.disabled"
          class="q-tabs__tab-close"
          @click.stop="removePane(pane.name); emit('tab-remove', pane.name)"
        >
          <svg viewBox="0 0 12 12" width="12" height="12"><path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </span>
      </button>
      <div
        v-if="type === 'line'"
        class="q-tabs__indicator"
        :style="indicatorStyle"
      />
      <button
        v-if="addable"
        class="q-tabs__add-btn"
        @click="handleAdd"
      >
        <svg viewBox="0 0 12 12" width="12" height="12"><path d="M6 1v10M1 6h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="q-tabs__content">
      <slot />
    </div>
  </div>
</template>

<style lang="scss">
@use './tabs.scss';
</style>
