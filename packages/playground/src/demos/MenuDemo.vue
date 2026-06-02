<script setup lang="ts">
import { ref, h, type Component } from 'vue'

const HomeIcon: Component = {
  render() {
    return h('svg', { viewBox: '0 0 24 24', width: '1em', height: '1em', fill: 'currentColor' }, [
      h('path', { d: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z' })
    ])
  }
}
const SettingIcon: Component = {
  render() {
    return h('svg', { viewBox: '0 0 24 24', width: '1em', height: '1em', fill: 'currentColor' }, [
      h('path', { d: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z' })
    ])
  }
}
const UserIcon: Component = {
  render() {
    return h('svg', { viewBox: '0 0 24 24', width: '1em', height: '1em', fill: 'currentColor' }, [
      h('path', { d: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' })
    ])
  }
}

const activeMenu = ref('1')
const activeMenu2 = ref('a')
const activeMenu3 = ref('h1')
const activeMenu4 = ref('d1')
const activeMenu5 = ref('a1-1')
const activeMenu6 = ref('c-item1')
const collapsed = ref(false)

const dataMenu = [
  { key: 'd1', label: '首页', icon: HomeIcon },
  { key: 'd2', label: '系统管理', icon: SettingIcon, children: [
    { key: 'd2-1', label: '用户管理' },
    { key: 'd2-2', label: '角色管理', disabled: true },
    { key: 'd2-3', label: '权限配置' },
  ]},
  { type: 'group' as const, groupTitle: '帮助', children: [
    { key: 'd3-1', label: '使用文档' },
    { key: 'd3-2', label: '关于我们' },
  ]},
]
</script>

<template>
  <section>
    <h2>Menu - 垂直模式 (模板插槽)</h2>
    <q-menu v-model="activeMenu" :default-openeds="['sub1']" style="width: 240px;">
      <q-menu-item index="1" :icon="HomeIcon">首页</q-menu-item>
      <q-sub-menu index="sub1" title="系统管理" :icon="SettingIcon">
        <q-menu-item index="2-1">用户管理</q-menu-item>
        <q-menu-item index="2-2" disabled>角色管理</q-menu-item>
        <q-menu-item index="2-3">权限配置</q-menu-item>
      </q-sub-menu>
      <q-menu-item-group title="帮助">
        <q-menu-item index="3-1">使用文档</q-menu-item>
        <q-menu-item index="3-2">关于我们</q-menu-item>
      </q-menu-item-group>
    </q-menu>
    <p style="margin-top: 12px; color: #606266;">当前选中: {{ activeMenu }}</p>
  </section>

  <section>
    <h2>Menu - 垂直模式 (深色主题)</h2>
    <q-menu v-model="activeMenu2" theme="dark" style="width: 240px;">
      <q-menu-item index="a" :icon="HomeIcon">首页</q-menu-item>
      <q-menu-item index="b" :icon="SettingIcon">设置</q-menu-item>
      <q-menu-item index="c" :icon="UserIcon">个人中心</q-menu-item>
    </q-menu>
    <p style="margin-top: 12px; color: #606266;">当前选中: {{ activeMenu2 }}</p>
  </section>

  <section>
    <h2>Menu - 水平模式</h2>
    <q-menu v-model="activeMenu3" mode="horizontal">
      <q-menu-item index="h1">首页</q-menu-item>
      <q-sub-menu index="h2" title="产品">
        <q-menu-item index="h2-1">产品A</q-menu-item>
        <q-menu-item index="h2-2">产品B</q-menu-item>
        <q-menu-item index="h2-3">产品C</q-menu-item>
      </q-sub-menu>
      <q-menu-item index="h3">关于</q-menu-item>
      <q-menu-item index="h4" disabled>联系</q-menu-item>
    </q-menu>
    <p style="margin-top: 12px; color: #606266;">当前选中: {{ activeMenu3 }}</p>
  </section>

  <section>
    <h2>Menu - 数据驱动模式</h2>
    <q-menu v-model="activeMenu4" :items="dataMenu" style="width: 240px;" />
    <p style="margin-top: 12px; color: #606266;">当前选中: {{ activeMenu4 }}</p>
  </section>

  <section>
    <h2>Menu - 手风琴模式</h2>
    <q-menu v-model="activeMenu5" unique-opened :default-openeds="['a1']" style="width: 240px;">
      <q-sub-menu index="a1" title="导航一">
        <q-menu-item index="a1-1">选项1</q-menu-item>
        <q-menu-item index="a1-2">选项2</q-menu-item>
      </q-sub-menu>
      <q-sub-menu index="a2" title="导航二">
        <q-menu-item index="a2-1">选项3</q-menu-item>
        <q-menu-item index="a2-2">选项4</q-menu-item>
      </q-sub-menu>
      <q-sub-menu index="a3" title="导航三">
        <q-menu-item index="a3-1">选项5</q-menu-item>
      </q-sub-menu>
    </q-menu>
  </section>

  <section>
    <h2>Menu - 折叠模式</h2>
    <div style="display: flex; align-items: start; gap: 16px;">
      <button @click="collapsed = !collapsed" style="margin-bottom: 8px; padding: 4px 12px; cursor: pointer;">
        {{ collapsed ? '展开' : '折叠' }}
      </button>
    </div>
    <q-menu v-model="activeMenu6" :collapsed="collapsed" style="width: 240px;" :default-openeds="['c1']">
      <q-menu-item index="c-item1" :icon="HomeIcon">首页</q-menu-item>
      <q-sub-menu index="c1" title="系统管理" :icon="SettingIcon">
        <q-menu-item index="c1-1">用户管理</q-menu-item>
        <q-menu-item index="c1-2">角色管理</q-menu-item>
      </q-sub-menu>
      <q-menu-item index="c-item2" :icon="UserIcon">个人中心</q-menu-item>
    </q-menu>
  </section>
</template>

<style scoped>
section {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

h2 {
  color: #606266;
  font-size: 16px;
  margin: 0 0 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e4e7ed;
}
</style>
