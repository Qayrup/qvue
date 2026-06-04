<script lang="ts" setup>
import { computed, onUnmounted, provide, ref, triggerRef, shallowRef } from 'vue'
import type { SplitProps } from './index'
import type { PaneInfo } from './composables/useSplit'
import { SPLIT_KEY } from './composables/useSplit'

defineOptions({ name: 'QSplit' })

const props = withDefaults(defineProps<SplitProps>(), {
  direction: 'horizontal',
})

const panes = shallowRef<PaneInfo[]>([])

function registerPane(info: PaneInfo) {
  panes.value = [...panes.value, info]
}

function unregisterPane(index: number) {
  const idx = panes.value.findIndex(p => p.index === index)
  if (idx > -1) {
    panes.value.splice(idx, 1)
    triggerRef(panes)
  }
}

provide(SPLIT_KEY, {
  direction: computed(() => props.direction),
  panes,
  registerPane,
  unregisterPane,
})

const isHorizontal = computed(() => props.direction === 'horizontal')

const dragState = ref<{
  index: number
  startX: number
  startY: number
  startSize: number
  nextStartSize: number
} | null>(null)

function onBarMouseDown(idx: number, e: MouseEvent) {
  e.preventDefault()
  const prevPane = panes.value[idx]
  const nextPane = panes.value[idx + 1]
  if (!prevPane?.el.value || !nextPane?.el.value) return

  const isH = isHorizontal.value
  const prevRect = prevPane.el.value.getBoundingClientRect()
  const nextRect = nextPane.el.value.getBoundingClientRect()

  dragState.value = {
    index: idx,
    startX: e.clientX,
    startY: e.clientY,
    startSize: isH ? prevRect.width : prevRect.height,
    nextStartSize: isH ? nextRect.width : nextRect.height,
  }

  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
  document.body.style.userSelect = 'none'
  document.body.style.cursor = isH ? 'col-resize' : 'row-resize'
}

function onMouseMove(e: MouseEvent) {
  if (!dragState.value) return
  const { index, startX, startY, startSize, nextStartSize } = dragState.value
  const isH = isHorizontal.value
  const delta = isH ? e.clientX - startX : e.clientY - startY

  const prevPane = panes.value[index]
  const nextPane = panes.value[index + 1]

  let newPrevSize = startSize + delta
  let newNextSize = nextStartSize - delta

  if (prevPane) {
    const minVal = prevPane.min()
    const maxVal = prevPane.max()
    if (newPrevSize < minVal) newPrevSize = minVal
    if (maxVal > 0 && newPrevSize > maxVal) newPrevSize = maxVal
  }
  if (nextPane) {
    const minVal = nextPane.min()
    const maxVal = nextPane.max()
    if (newNextSize < minVal) newNextSize = minVal
    if (maxVal > 0 && newNextSize > maxVal) newNextSize = maxVal
  }

  if (prevPane) prevPane.size.value = newPrevSize
  if (nextPane) nextPane.size.value = newNextSize
}

function cleanupDrag() {
  dragState.value = null
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseUp)
  document.body.style.userSelect = ''
  document.body.style.cursor = ''
}

function onMouseUp() {
  cleanupDrag()
}

onUnmounted(() => {
  cleanupDrag()
})

const bars = computed(() => {
  const result: { index: number; disabled: boolean }[] = []
  for (let i = 0; i < panes.value.length - 1; i++) {
    result.push({
      index: i,
      disabled: panes.value[i].collapsed.value || (panes.value[i + 1]?.collapsed.value ?? false),
    })
  }
  return result
})
</script>

<template>
  <div :class="['q-split', `q-split--${props.direction}`]">
    <slot />
    <template v-for="bar in bars" :key="bar.index">
      <div
        v-if="!bar.disabled"
        :class="['q-split__bar', `q-split__bar--${props.direction}`]"
        @mousedown="onBarMouseDown(bar.index, $event)"
      >
        <div class="q-split__bar-handle" />
      </div>
    </template>
  </div>
</template>

<style lang="scss">
@use './split.scss';
</style>
