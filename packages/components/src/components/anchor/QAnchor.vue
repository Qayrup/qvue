<script lang="ts" setup>
import { computed, onMounted, onUnmounted, provide, ref } from 'vue'
import type { AnchorProps, AnchorEmits, AnchorItem } from './index'
import { ANCHOR_KEY } from './composables/useAnchor'

defineOptions({ name: 'QAnchor' })

const props = withDefaults(defineProps<AnchorProps>(), {
  offsetTop: 0,
  bound: 12,
})
const emit = defineEmits<AnchorEmits>()

const activeKey = ref('')

let observer: IntersectionObserver | null = null
let container: HTMLElement | Window = typeof window !== 'undefined' ? window : ({} as Window)
const targetEls = new Map<string, HTMLElement>()

function getContainer(): HTMLElement | Window {
  if (props.container && typeof window !== 'undefined') {
    const el = document.querySelector(props.container)
    if (el) return el as HTMLElement
  }
  return typeof window !== 'undefined' ? window : ({} as Window)
}

function setupObserver() {
  if (typeof IntersectionObserver === 'undefined') return
  observer = new IntersectionObserver(
    (entries) => {
      let best: { key: string; ratio: number } | null = null
      for (const entry of entries) {
        const key = entry.target.getAttribute('id')
        if (key) {
          if (entry.isIntersecting && entry.intersectionRatio > (best?.ratio ?? 0)) {
            best = { key, ratio: entry.intersectionRatio }
          }
        }
      }
      if (best) {
        activeKey.value = best.key
        emit('change', best.key)
      }
    },
    {
      rootMargin: `-${props.offsetTop}px 0px 0px 0px`,
      threshold: [0, 0.25, 0.5, 0.75, 1],
    },
  )
}

function observeTargets() {
  if (!observer || !props.items) return
  for (const item of flattenItems(props.items)) {
    const el = document.getElementById(item.href.replace('#', ''))
    if (el) {
      observer.observe(el)
      targetEls.set(item.key, el)
    }
  }
}

function flattenItems(items: AnchorItem[]): AnchorItem[] {
  const result: AnchorItem[] = []
  for (const item of items) {
    result.push(item)
    if (item.children) {
      result.push(...flattenItems(item.children))
    }
  }
  return result
}

function scrollTo(href: string) {
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (el) {
    const targetTop = el.getBoundingClientRect().top + (container instanceof Window ? window.pageYOffset : (container as HTMLElement).scrollTop)
    const finalTop = targetTop - props.offsetTop - props.bound

    if (container instanceof Window) {
      window.scrollTo({ top: finalTop, behavior: 'smooth' })
    } else {
      ;(container as HTMLElement).scrollTo({ top: finalTop, behavior: 'smooth' })
    }
  }
}

function handleClick(item: AnchorItem) {
  activeKey.value = item.key
  scrollTo(item.href)
  emit('click', item)
}

onMounted(() => {
  container = getContainer()
  setupObserver()
  observeTargets()
})

onUnmounted(() => {
  observer?.disconnect()
})

provide(ANCHOR_KEY, { activeKey, scrollTo })
</script>

<template>
  <nav class="q-anchor">
    <ul class="q-anchor__list">
      <template v-if="items">
        <template v-for="item in flattenItems(items)" :key="item.key">
          <li
            :class="['q-anchor__item', { 'is-active': activeKey === item.key }]"
            @click="handleClick(item)"
          >
            <a :href="item.href" class="q-anchor__link" @click.prevent>
              {{ item.title }}
            </a>
          </li>
        </template>
      </template>
      <slot v-else />
    </ul>
  </nav>
</template>

<style lang="scss">
@use './anchor.scss';
</style>
