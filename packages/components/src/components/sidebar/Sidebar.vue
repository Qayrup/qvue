<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import type { SidebarProps, SidebarEmits, SidebarItem } from './index'

defineOptions({ name: 'QSidebar' })

const props = withDefaults(defineProps<SidebarProps>(), {
  items: () => [],
  activePath: '',
  collapsed: false,
  collapsedWidth: '64px',
})

const emit = defineEmits<SidebarEmits>()

const collapsedState = ref<Record<number, boolean>>({})

function isCollapsed(idx: number, item: SidebarItem): boolean {
  if (collapsedState.value[idx] !== undefined) {
    return collapsedState.value[idx]
  }
  return item.collapsed ?? false
}

function toggle(idx: number) {
  collapsedState.value[idx] = !isCollapsed(idx, props.items[idx])
}

watch(() => props.activePath, () => {
  collapsedState.value = {}
})

function normalizePath(p: string): string {
  return p.replace(/\.html$/, '').replace(/\/$/, '')
}

function isActive(link: string): boolean {
  const current = normalizePath(props.activePath)
  const target = normalizePath(link)
  return current === target || current.startsWith(target + '#')
}

function hasActiveChild(item: SidebarItem): boolean {
  if (item.items) {
    return item.items.some(
      child => isActive(child.link!) || (child.items && hasActiveChild(child)),
    )
  }
  return false
}

function onNavigate(link: string, event: MouseEvent) {
  event.preventDefault()
  emit('navigate', link)
}
</script>

<template>
  <aside v-if="items.length" class="q-sidebar">
    <slot name="logo" />
    <nav class="q-sidebar__nav" aria-label="侧边栏导航">
      <template v-for="(item, idx) in items" :key="idx">
        <div
          v-if="item.items"
          class="q-sidebar__group"
          :class="{ 'is-open': !isCollapsed(idx, item) }"
        >
          <button
            class="q-sidebar__group-title"
            :aria-expanded="!isCollapsed(idx, item)"
            @click="toggle(idx)"
          >
            <slot name="icon" :name="item.icon">
              <span v-if="item.icon" class="q-sidebar__icon">{{ item.icon }}</span>
            </slot>
            <span>{{ item.text }}</span>
            <svg
              class="q-sidebar__group-arrow"
              width="14" height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
          <div class="q-sidebar__group-items" :style="{
            maxHeight: isCollapsed(idx, item) ? '0' : (item.items?.length || 0) * 40 + 'px',
          }">
            <a
              v-for="(child, childIdx) in item.items"
              :key="childIdx"
              :href="child.link"
              class="q-sidebar__link"
              :class="{
                'is-active': child.link ? isActive(child.link) : hasActiveChild(child),
              }"
              @click="child.link && onNavigate(child.link, $event)"
            >
              <slot name="icon" :name="child.icon">
                <span v-if="child.icon" class="q-sidebar__icon">{{ child.icon }}</span>
              </slot>
              <span>{{ child.text }}</span>
            </a>
          </div>
        </div>

        <a
          v-else-if="item.link"
          :href="item.link"
          class="q-sidebar__link q-sidebar__link--top"
          :class="{ 'is-active': isActive(item.link) }"
          @click="onNavigate(item.link, $event)"
        >
          <slot name="icon" :name="item.icon">
            <span v-if="item.icon" class="q-sidebar__icon">{{ item.icon }}</span>
          </slot>
          <span>{{ item.text }}</span>
        </a>
      </template>
    </nav>
    <slot />
  </aside>
</template>

<style lang="scss">
@use './sidebar.scss';
</style>
