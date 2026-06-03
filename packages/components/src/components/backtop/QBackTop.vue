<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref, type StyleValue } from 'vue'
import type { BackTopProps, BackTopEmits } from './index'

defineOptions({ name: 'QBackTop' })

const props = withDefaults(defineProps<BackTopProps>(), {
  visibilityHeight: 200,
  right: 40,
  bottom: 40,
})
const emit = defineEmits<BackTopEmits>()

const visible = ref(false)
let scrollTarget: HTMLElement | Window = typeof window !== 'undefined' ? window : ({} as Window)
let rafId = 0

function resolveTarget() {
  if (props.target && typeof window !== 'undefined') {
    const el = document.querySelector(props.target)
    if (el) return el as HTMLElement
  }
  return typeof window !== 'undefined' ? window : ({} as Window)
}

function onScroll() {
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    rafId = 0
    const scrollTop = scrollTarget instanceof Window
      ? window.pageYOffset || document.documentElement.scrollTop
      : (scrollTarget as HTMLElement).scrollTop
    visible.value = scrollTop >= props.visibilityHeight
  })
}

function scrollToTop() {
  scrollTarget.scrollTo({ top: 0, behavior: 'smooth' })
  emit('click')
}

const btnStyle = computed<StyleValue>(() => ({
  position: 'fixed',
  right: `${props.right}px`,
  bottom: `${props.bottom}px`,
}))

onMounted(() => {
  scrollTarget = resolveTarget()
  scrollTarget.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  scrollTarget.removeEventListener('scroll', onScroll)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <Transition name="q-backtop">
    <button
      v-show="visible"
      class="q-backtop"
      :style="btnStyle"
      type="button"
      @click="scrollToTop"
    >
      <slot>
        <svg viewBox="0 0 16 16" width="16" height="16">
          <path d="M8 13V3M3 8l5-5 5 5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </slot>
    </button>
  </Transition>
</template>

<style lang="scss">
@use './backtop.scss';
</style>
