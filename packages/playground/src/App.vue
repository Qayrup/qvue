<script setup lang="ts">
import { ref, computed, markRaw, type Component } from 'vue'
import type { SidebarItem } from '@qvue/components'
import ButtonDemo from './demos/ButtonDemo.vue'
import TableDemo from './demos/TableDemo.vue'
import MenuDemo from './demos/MenuDemo.vue'
import CheckboxDemo from './demos/CheckboxDemo.vue'
import RadioDemo from './demos/RadioDemo.vue'
import ContainerDemo from './demos/ContainerDemo.vue'

interface DemoEntry {
  name: string
  label: string
  icon: string
  comp: Component
}

const demos: DemoEntry[] = [
  { name: 'button', label: 'Button 按钮', icon: 'M4 6c0-1.1.9-2 2-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z M9 12h6', comp: markRaw(ButtonDemo) },
  { name: 'table', label: 'Table 表格', icon: 'M3 3h18v18H3z M3 9h18 M3 15h18 M9 3v18 M15 3v18', comp: markRaw(TableDemo) },
  { name: 'menu', label: 'Menu 菜单', icon: 'M4 6h16 M4 12h10 M4 18h16 M18 14l3 3-3 3', comp: markRaw(MenuDemo) },
  { name: 'checkbox', label: 'Checkbox 多选框', icon: 'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z M17 9l-6 6-3-3', comp: markRaw(CheckboxDemo) },
  { name: 'radio', label: 'Radio 单选框', icon: 'M12 2a10 10 0 100 20 10 10 0 000-20z M12 7a5 5 0 100 10 5 5 0 000-10z', comp: markRaw(RadioDemo) },
  { name: 'container', label: 'Layout 布局', icon: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z', comp: markRaw(ContainerDemo) },
]

const activeName = ref('button')
const activePath = computed(() => `/${activeName.value}`)
const activeDemo = computed(() => demos.find(d => d.name === activeName.value)?.comp)

const sidebarItems = computed<SidebarItem[]>(() => [
  {
    text: 'Basic',
    collapsed: false,
    items: demos.filter(d => ['button'].includes(d.name)).map(d => ({
      text: d.label,
      link: `/${d.name}`,
      icon: d.icon,
    })),
  },
  {
    text: 'Form',
    collapsed: false,
    items: demos.filter(d => ['checkbox', 'radio'].includes(d.name)).map(d => ({
      text: d.label,
      link: `/${d.name}`,
      icon: d.icon,
    })),
  },
  {
    text: 'Data',
    collapsed: false,
    items: demos.filter(d => ['table'].includes(d.name)).map(d => ({
      text: d.label,
      link: `/${d.name}`,
      icon: d.icon,
    })),
  },
  {
    text: 'Navigation',
    collapsed: false,
    items: demos.filter(d => ['menu'].includes(d.name)).map(d => ({
      text: d.label,
      link: `/${d.name}`,
      icon: d.icon,
    })),
  },
  {
    text: 'Layout',
    collapsed: false,
    items: demos.filter(d => ['container'].includes(d.name)).map(d => ({
      text: d.label,
      link: `/${d.name}`,
      icon: d.icon,
    })),
  },
])

function onSidebarNavigate(link: string) {
  const name = link.replace('/', '')
  if (demos.some(d => d.name === name)) {
    activeName.value = name
  }
}

</script>

<template>
  <q-container tag="div" class="pg-layout" direction="vertical">
    <q-header height="56px" class="pg-header">
      <q-navbar
        logo="QVue Playground"
        height="100%"
        active-path="/"
        @navigate="() => {}"
      >
        <template #logo>
          <span class="pg-logo">QVue Playground</span>
        </template>
      </q-navbar>
    </q-header>

    <q-container class="pg-body">
      <q-aside width="240px" class="pg-aside">
        <q-sidebar
          :items="sidebarItems"
          :active-path="activePath"
          @navigate="onSidebarNavigate"
        >
          <template #icon="{ name }">
            <svg
              v-if="name"
              viewBox="0 0 24 24"
              width="18" height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              style="margin-right: 8px; flex-shrink: 0; opacity: 0.7;"
            >
              <path :d="name" />
            </svg>
          </template>
        </q-sidebar>
      </q-aside>

      <q-main class="pg-main">
        <component :is="activeDemo" v-if="activeDemo" />
        <div v-else class="pg-empty">选择组件查看演示</div>
      </q-main>
    </q-container>
  </q-container>
</template>

<style lang="scss">
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif;
}

.pg-layout {
  height: 100vh;
}

.pg-header {
  border-bottom: 1px solid #e4e7ed;
  background: #fff;
}

.pg-logo {
  font-size: 16px;
  font-weight: 700;
  color: #409eff;
}

.pg-body {
  flex: 1;
  min-height: 0;
}

.pg-aside {
  border-right: 1px solid #e4e7ed;
  background: #fff;
}

.pg-main {
  background: #f5f7fa;
  padding: 24px;
  overflow-y: auto;
}

.pg-empty {
  color: #909399;
  font-size: 14px;
  text-align: center;
  padding: 60px 0;
}
</style>
