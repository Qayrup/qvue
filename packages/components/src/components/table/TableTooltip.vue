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
      :class="['q-table-tooltip__popper', `is-${effect}`]"
      :style="popperStyle"
    >
      <slot name="content">{{ content }}</slot>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { ref, nextTick } from 'vue'

defineOptions({ name: 'QTableTooltip' })

const props = withDefaults(defineProps<{
  content?: string
  effect?: 'dark' | 'light'
  disabled?: boolean
}>(), {
  effect: 'dark',
  disabled: false,
})

const visible = ref(false)
const popperStyle = ref<Record<string, string>>({})
const cellRef = ref<HTMLElement | null>(null)
const popperRef = ref<HTMLElement | null>(null)

function isOverflowing(): boolean {
  const el = cellRef.value
  if (!el) return false
  const inner = el.querySelector('.q-table-tooltip__content') as HTMLElement | null
  if (inner) {
    return inner.scrollWidth > inner.clientWidth
  }
  return el.scrollWidth > el.clientWidth
}

async function onMouseEnter() {
  if (props.disabled) return
  await nextTick()
  if (!isOverflowing()) return
  visible.value = true
  await nextTick()
  position()
}

function onMouseLeave() {
  visible.value = false
}

function position() {
  const trigger = cellRef.value
  const popper = popperRef.value
  if (!trigger || !popper) return

  const triggerRect = trigger.getBoundingClientRect()
  const popperRect = popper.getBoundingClientRect()

  let top = triggerRect.bottom + 4
  let left = triggerRect.left + (triggerRect.width - popperRect.width) / 2

  // Keep within viewport
  if (left < 8) left = 8
  if (left + popperRect.width > window.innerWidth - 8) {
    left = window.innerWidth - popperRect.width - 8
  }
  if (top + popperRect.height > window.innerHeight - 8) {
    top = triggerRect.top - popperRect.height - 4
  }

  popperStyle.value = {
    position: 'fixed',
    top: `${top}px`,
    left: `${left}px`,
  }
}
</script>
