<script lang="ts" setup>
import { onMounted, onUnmounted, ref, type CSSProperties } from 'vue'
import type { AffixProps, AffixEmits } from './index'

defineOptions({ name: 'QAffix' })

const props = withDefaults(defineProps<AffixProps>(), {
  offsetTop: 0,
  position: 'top',
})
const emit = defineEmits<AffixEmits>()

const wrapperRef = ref<HTMLElement | null>(null)
const isFixed = ref(false)
const fixedStyle = ref<CSSProperties>({})
const placeholderStyle = ref<CSSProperties>({})

let scrollTarget: HTMLElement | Window = typeof window !== 'undefined' ? window : ({} as Window)

function resolveTarget(): HTMLElement | Window {
  if (props.target && typeof window !== 'undefined') {
    const el = document.querySelector(props.target)
    if (el) return el as HTMLElement
  }
  return typeof window !== 'undefined' ? window : ({} as Window)
}

function updatePosition() {
  if (!wrapperRef.value) return
  const rect = wrapperRef.value.getBoundingClientRect()
  const container = scrollTarget instanceof Window
    ? { top: 0, bottom: window.innerHeight, width: window.innerWidth }
    : (scrollTarget as HTMLElement).getBoundingClientRect()

  if (props.position === 'top') {
    if (rect.top <= props.offsetTop) {
      isFixed.value = true
      fixture()
    } else {
      release()
    }
  } else {
    if (rect.bottom >= container.bottom - (props.offsetBottom ?? 0)) {
      isFixed.value = true
      fixture()
    } else {
      release()
    }
  }
  emit('change', isFixed.value)
}

function fixture() {
  if (!wrapperRef.value) return
  const rect = wrapperRef.value.getBoundingClientRect()
  placeholderStyle.value = { width: `${rect.width}px`, height: `${rect.height}px` }
  if (props.position === 'top') {
    fixedStyle.value = { position: 'fixed', top: `${props.offsetTop}px`, zIndex: 100 }
  } else {
    fixedStyle.value = { position: 'fixed', bottom: `${props.offsetBottom ?? 0}px`, zIndex: 100 }
  }
}

function release() {
  isFixed.value = false
  fixedStyle.value = {}
  placeholderStyle.value = {}
}

onMounted(() => {
  scrollTarget = resolveTarget()
  scrollTarget.addEventListener('scroll', updatePosition)
  window.addEventListener('resize', updatePosition)
  updatePosition()
})

onUnmounted(() => {
  scrollTarget.removeEventListener('scroll', updatePosition)
  window.removeEventListener('resize', updatePosition)
})
</script>

<template>
  <div ref="wrapperRef" class="q-affix">
    <div v-if="isFixed" class="q-affix__placeholder" :style="placeholderStyle" />
    <div :class="{ 'q-affix__fixed': isFixed }" :style="isFixed ? fixedStyle : {}">
      <slot />
    </div>
  </div>
</template>

<style lang="scss">
@use './affix.scss';
</style>
