<script lang="ts" setup>
import { computed, ref, nextTick, onMounted } from 'vue'
import type { CollapseItemProps } from './index'
import { useCollapseContext } from './composables/useCollapse'

defineOptions({ name: 'QCollapseItem' })

const props = withDefaults(defineProps<CollapseItemProps>(), {
  title: '',
})

const collapse = useCollapseContext()

const isActive = computed(() => collapse?.activeNames.value.includes(props.name) ?? false)

const contentRef = ref<HTMLElement | null>(null)
const contentHeight = ref('0px')

function toggle() {
  if (props.disabled || !collapse) return
  collapse.toggleItem(props.name)
  void nextTick(() => updateHeight())
}

function updateHeight() {
  if (!contentRef.value) return
  const el = contentRef.value
  if (collapse?.activeNames.value.includes(props.name)) {
    el.style.maxHeight = el.scrollHeight + 'px'
  } else {
    el.style.maxHeight = '0px'
  }
}

onMounted(() => {
  if (isActive.value) {
    void nextTick(() => updateHeight())
  }
})

const headerClasses = computed(() => [
  'q-collapse-item__header',
  { 'is-active': isActive.value, 'is-disabled': props.disabled },
])
</script>

<template>
  <div :class="['q-collapse-item', { 'is-active': isActive, 'is-disabled': props.disabled }]">
    <button :class="headerClasses" type="button" :disabled="props.disabled" @click="toggle">
      <span class="q-collapse-item__title">
        <slot name="title">{{ title }}</slot>
      </span>
      <svg
        class="q-collapse-item__arrow"
        :class="{ 'is-open': isActive }"
        viewBox="0 0 16 16"
        width="14"
        height="14"
      >
        <path d="M5 6l3 4 3-4" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <div
      ref="contentRef"
      class="q-collapse-item__content"
      :style="contentHeight !== '0px' ? { maxHeight: contentHeight } : {}"
    >
      <div class="q-collapse-item__body">
        <slot />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@use './collapse.scss';
</style>
