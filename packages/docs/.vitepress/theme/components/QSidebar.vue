<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { getIcon } from '../icons'
import type { DefaultTheme } from 'vitepress'

const { theme, frontmatter } = useData()
const route = useRoute()

type SidebarItem = DefaultTheme.SidebarItem

// Find the sidebar items matching the current route path
const sidebarItems = computed<SidebarItem[]>(() => {
  const raw = theme.value.sidebar
  if (!raw) return []
  // Object form: { '/path/': [...] }
  if (typeof raw === 'object' && !Array.isArray(raw)) {
    // Find matching path prefix — longest match first
    const path = route.path
    const keys = Object.keys(raw).sort((a, b) => b.length - a.length)
    for (const key of keys) {
      if (path.startsWith(key)) {
        return raw[key] as SidebarItem[]
      }
    }
    return []
  }
  // Array form
  if (Array.isArray(raw)) return raw
  return []
})

// Collapse state for groups (keyed by group text)
const collapsedState = ref<Record<string, boolean>>({})

function isCollapsed(item: SidebarItem): boolean {
  if (collapsedState.value[item.text!] !== undefined) {
    return collapsedState.value[item.text!]
  }
  return item.collapsed ?? false
}

function toggle(item: SidebarItem) {
  collapsedState.value[item.text!] = !isCollapsed(item)
}

// Reset collapse state on route change
watch(() => route.path, () => {
  collapsedState.value = {}
})

function normalizePath(p: string): string {
  return p.replace(/\.html$/, '').replace(/\/$/, '')
}

function isActive(link: string): boolean {
  const current = normalizePath(route.path)
  const target = normalizePath(link)
  return current === target || current.startsWith(target + '#')
}

function hasActiveChild(item: SidebarItem): boolean {
  if (item.items) {
    return item.items.some(child => isActive(child.link!) || (child.items && hasActiveChild(child)))
  }
  return false
}

function getItemIcon(item: SidebarItem): string {
  return (item as any).icon ?? ''
}
</script>

<template>
  <aside v-if="sidebarItems.length" class="QSidebar">
    <nav class="sidebar-nav" aria-label="侧边栏导航">
      <template v-for="item in sidebarItems" :key="item.text">
        <!-- Group with children -->
        <div
          v-if="item.items"
          class="sidebar-group"
          :class="{ open: !isCollapsed(item) }"
        >
          <button class="sidebar-group__title" @click="toggle(item)">
            <component
              :is="getIcon(getItemIcon(item))"
              v-if="getIcon(getItemIcon(item))"
            />
            <span>{{ item.text }}</span>
            <svg
              class="sidebar-group__arrow"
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
          <div
            class="sidebar-group__items"
            :style="{
              maxHeight: isCollapsed(item) ? '0' : (item.items?.length || 0) * 36 + 'px',
            }"
          >
            <a
              v-for="child in item.items"
              :key="child.link"
              :href="child.link"
              class="sidebar-link"
              :class="{
                'is-active': child.link ? isActive(child.link) : hasActiveChild(child),
              }"
            >
              <component
                :is="getIcon(getItemIcon(child))"
                v-if="getIcon(getItemIcon(child))"
              />
              <span>{{ child.text }}</span>
            </a>
          </div>
        </div>

        <!-- Simple link -->
        <a
          v-else-if="item.link"
          :href="item.link"
          class="sidebar-link sidebar-link--top"
          :class="{ 'is-active': isActive(item.link) }"
        >
          <component
            :is="getIcon(getItemIcon(item))"
            v-if="getIcon(getItemIcon(item))"
          />
          <span>{{ item.text }}</span>
        </a>
      </template>
    </nav>
  </aside>
</template>
