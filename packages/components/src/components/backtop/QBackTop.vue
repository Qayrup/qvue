<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref, watch, type CSSProperties } from 'vue'
import type { BackTopProps, BackTopEmits } from './index'
import { useScrollTarget } from '../../composables/useScrollTarget'

defineOptions({ name: 'QBackTop' })

const props = withDefaults(defineProps<BackTopProps>(), {
  visibilityHeight: 200,
  right: 40,
  bottom: 40,
})
const emit = defineEmits<BackTopEmits>()

const visible = ref(false)
const scrollTarget = useScrollTarget(computed(() => props.target))
let rafId = 0

function onScroll() {
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    rafId = 0
    const target = scrollTarget.value
    const scrollTop = target instanceof Window
      ? window.scrollY || document.documentElement.scrollTop
      : (target as HTMLElement).scrollTop
    visible.value = scrollTop >= props.visibilityHeight
  })
}

function scrollToTop() {
  scrollTarget.value.scrollTo({ top: 0, behavior: 'smooth' })
  emit('click')
}

const btnStyle = computed<CSSProperties>(() => ({
  position: 'fixed',
  right: `${props.right}px`,
  bottom: `${props.bottom}px`,
}))

onMounted(() => {
  scrollTarget.value.addEventListener('scroll', onScroll, { passive: true })
})

watch(scrollTarget, (next, prev) => {
  if (prev && prev !== next) {
    prev.removeEventListener('scroll', onScroll)
  }
  if (next && next !== prev) {
    next.addEventListener('scroll', onScroll, { passive: true })
  }
})

onUnmounted(() => {
  scrollTarget.value.removeEventListener('scroll', onScroll, { passive: true } as any)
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
