<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref, watch, type CSSProperties } from 'vue'
import type { AffixProps, AffixEmits } from './index'
import { useScrollTarget } from '../../composables/useScrollTarget'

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

const scrollTarget = useScrollTarget(computed(() => props.target))

let rafPending = false

function updatePosition() {
  if (rafPending) return
  rafPending = true
  requestAnimationFrame(() => {
    rafPending = false
    if (!wrapperRef.value) return
    const rect = wrapperRef.value.getBoundingClientRect()
    const container = scrollTarget.value instanceof Window
      ? { top: 0, bottom: window.innerHeight, width: window.innerWidth }
      : (scrollTarget.value as HTMLElement).getBoundingClientRect()

    if (props.position === 'top') {
      if (rect.top <= props.offsetTop) {
        if (!isFixed.value) { isFixed.value = true; fixture() }
      } else {
        if (isFixed.value) release()
      }
    } else {
      if (rect.bottom >= container.bottom - (props.offsetBottom ?? 0)) {
        if (!isFixed.value) { isFixed.value = true; fixture() }
      } else {
        if (isFixed.value) release()
      }
    }
  })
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
  emit('change', true)
}

function release() {
  isFixed.value = false
  fixedStyle.value = {}
  placeholderStyle.value = {}
  emit('change', false)
}

onMounted(() => {
  const target = scrollTarget.value
  target.addEventListener('scroll', updatePosition, { passive: true })
  window.addEventListener('resize', updatePosition)
  updatePosition()
})

watch(scrollTarget, (next, prev) => {
  if (prev && prev !== next) {
    prev.removeEventListener('scroll', updatePosition)
  }
  if (next && next !== prev) {
    next.addEventListener('scroll', updatePosition, { passive: true })
    updatePosition()
  }
})

onUnmounted(() => {
  const target = scrollTarget.value
  target.removeEventListener('scroll', updatePosition, { passive: true } as any)
  window.removeEventListener('resize', updatePosition)
  if (rafPending) {
    rafPending = false
  }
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
