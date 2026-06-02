<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, useRouter } from 'vitepress'
import type { SidebarItem, NavItem } from '@qvue/components'
import { getIcon } from './icons'

const { theme, isDark } = useData()
const route = useRoute()
const router = useRouter()

const navItems = computed<NavItem[]>(() => {
  return (theme.value.nav || []).map(item => ({
    text: item.text || '',
    link: item.link || '/',
  }))
})

const sidebarItems = computed<SidebarItem[]>(() => {
  const raw = theme.value.sidebar
  if (!raw) return []
  if (typeof raw === 'object' && !Array.isArray(raw)) {
    const path = route.path
    const keys = Object.keys(raw).sort((a, b) => b.length - a.length)
    for (const key of keys) {
      if (path.startsWith(key)) {
        return (raw[key] || []).map(convertItem)
      }
    }
    return []
  }
  if (Array.isArray(raw)) return raw.map(convertItem)
  return []
})

function convertItem(item: any): SidebarItem {
  return {
    text: item.text,
    link: item.link,
    icon: item.icon || undefined,
    collapsed: item.collapsed,
    items: item.items?.map(convertItem),
  }
}

function onNavbarNavigate(link: string) {
  router.go(link)
}

function onSidebarNavigate(link: string) {
  router.go(link)
}

function toggleTheme() {
  isDark.value = !isDark.value
}
</script>

<template>
  <q-container tag="div" class="docs-layout" direction="vertical">
    <q-header class="docs-header">
      <q-navbar
        :items="navItems"
        :active-path="route.path"
        logo="QVue"
        height="100%"
        @navigate="onNavbarNavigate"
      >
        <template #logo>
          <a class="docs-logo" href="/" @click.prevent="onNavbarNavigate('/')">
            QVue
          </a>
        </template>
        <template #actions>
          <button class="docs-theme-toggle" :aria-label="isDark ? '切换到亮色模式' : '切换到暗色模式'" @click="toggleTheme">
            <svg v-if="!isDark" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
            <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          </button>
        </template>
      </q-navbar>
    </q-header>

    <q-container class="docs-body">
      <q-aside v-if="sidebarItems.length" width="260px" class="docs-aside">
        <q-sidebar
          :items="sidebarItems"
          :active-path="route.path"
          @navigate="onSidebarNavigate"
        >
          <template #icon="{ name }">
            <component :is="getIcon(name)" v-if="getIcon(name)" />
          </template>
        </q-sidebar>
      </q-aside>

      <q-main class="docs-main">
        <div class="docs-content">
          <Content />
        </div>
      </q-main>
    </q-container>
  </q-container>
</template>

<style lang="scss">
.docs-layout {
  height: 100vh;
}

.docs-header {
  border-bottom: 1px solid var(--vp-c-divider);
}

.docs-logo {
  font-size: 18px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: var(--vp-c-brand-1);
  }
}

.docs-body {
  flex: 1;
  min-height: 0;
}

.docs-aside {
  border-right: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);

  @media (max-width: 959px) {
    display: none;
  }
}

.docs-main {
  background: var(--vp-c-bg);
}

.docs-content {
  max-width: 900px;
  padding: 24px 48px;
  margin: 0 auto;

  @media (max-width: 767px) {
    padding: 16px 24px;
  }
}

.docs-theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;

  &:hover {
    color: var(--vp-c-text-1);
    border-color: var(--vp-c-brand-1);
  }
}
</style>
