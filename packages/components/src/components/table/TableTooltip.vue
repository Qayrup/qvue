<template>
  <div
    ref="cellRef"
    class="q-table-tooltip__trigger"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
  >
    <div class="q-table-tooltip__content">
      <slot />
    </div>
  </div>
  <Teleport to="body" v-if="visible">
    <div
      ref="popperRef"
      :class="['q-table-tooltip__popper', `is-${effect}`, options?.popperClass]"
      :style="[popperStyle, options?.popperStyle]"
    >
      <slot name="content">{{ content }}</slot>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { ref, nextTick, onUnmounted } from 'vue'
import type { TooltipOptions } from './index'

defineOptions({ name: 'QTableTooltip' })

const props = withDefaults(defineProps<{
  content?: string
  effect?: 'dark' | 'light'
  disabled?: boolean
  options?: TooltipOptions
}>(), {
  effect: 'dark',
  disabled: false,
})

const visible = ref(false)
const popperStyle = ref<Record<string, string>>({})
const cellRef = ref<HTMLElement | null>(null)
const popperRef = ref<HTMLElement | null>(null)

let showTimer: ReturnType<typeof setTimeout> | null = null
let hideTimer: ReturnType<typeof setTimeout> | null = null

onUnmounted(() => {
  if (showTimer) clearTimeout(showTimer)
  if (hideTimer) clearTimeout(hideTimer)
})

function isOverflowing(): boolean {
  const el = cellRef.value
  if (!el) return false
  const inner = el.querySelector('.q-table-tooltip__content') as HTMLElement | null
  if (inner) {
    return inner.scrollWidth > inner.clientWidth
  }
  return el.scrollWidth > el.clientWidth
}

function onMouseEnter() {
  if (props.disabled) return
  if (hideTimer) { clearTimeout(hideTimer); hideTimer = null }
  const delay = props.options?.showAfter ?? 200
  showTimer = setTimeout(async () => {
    showTimer = null
    await nextTick()
    if (!isOverflowing()) return
    visible.value = true
    await nextTick()
    position()
  }, delay)
}

function onMouseLeave() {
  if (showTimer) { clearTimeout(showTimer); showTimer = null }
  const delay = props.options?.hideAfter ?? 0
  if (delay > 0) {
    hideTimer = setTimeout(() => {
      hideTimer = null
      visible.value = false
    }, delay)
  } else {
    visible.value = false
  }
}

function position() {
  const trigger = cellRef.value
  const popper = popperRef.value
  if (!trigger || !popper) return

  const triggerRect = trigger.getBoundingClientRect()
  const popperRect = popper.getBoundingClientRect()
  const gap = props.options?.offset ?? 4
  const placement = props.options?.placement ?? 'bottom'

  let top: number
  let left: number

  if (placement.startsWith('top')) {
    top = triggerRect.top - popperRect.height - gap
  } else {
    top = triggerRect.bottom + gap
  }

  if (placement.endsWith('start')) {
    left = triggerRect.left
  } else if (placement.endsWith('end')) {
    left = triggerRect.right - popperRect.width
  } else {
    left = triggerRect.left + (triggerRect.width - popperRect.width) / 2
  }

  // Keep within viewport
  if (left < 8) left = 8
  if (left + popperRect.width > window.innerWidth - 8) {
    left = window.innerWidth - popperRect.width - 8
  }
  if (top < 8) top = 8
  if (top + popperRect.height > window.innerHeight - 8) {
    if (placement.startsWith('top')) {
      top = triggerRect.bottom + gap
    } else {
      top = triggerRect.top - popperRect.height - gap
    }
  }

  popperStyle.value = {
    position: 'fixed',
    top: `${top}px`,
    left: `${left}px`,
  }
}
</script>
