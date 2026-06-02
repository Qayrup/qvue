<script setup lang="ts">
import { ref } from 'vue'

const sidebarNavItems = [
  { text: '导航一', link: '#', icon: 'nav' },
  {
    text: '导航二',
    icon: 'nav',
    collapsed: false,
    items: [
      { text: '选项 2-1', link: '#' },
      { text: '选项 2-2', link: '#' },
      { text: '选项 2-3', link: '#' },
    ],
  },
  { text: '导航三', link: '#', icon: 'nav' },
]

const sidebarActive = ref('#')
</script>

<template>
  <section>
    <h2>Container - 基础三栏布局</h2>
    <p style="margin-bottom: 12px; color: #909399; font-size: 13px;">
      QContainer + QHeader + QAside + QMain + QFooter，高度固定 400px
    </p>
    <div style="height: 400px; border: 1px solid var(--q-border-color-base, #dcdfe6); border-radius: 8px; overflow: hidden;">
      <q-container direction="vertical" style="height: 100%;">
        <q-header height="56px" style="background: #409eff; color: #fff; display: flex; align-items: center; padding: 0 20px; font-weight: 600;">
          QHeader
        </q-header>
        <q-container style="flex: 1; min-height: 0;">
          <q-aside width="200px" style="background: #f5f7fa; padding: 16px; border-right: 1px solid #e4e7ed;">
            <div style="font-size: 13px; color: #909399;">QAside</div>
            <q-sidebar
              :items="sidebarNavItems"
              :active-path="sidebarActive"
              style="margin-top: 12px; padding: 0; border: none; background: transparent;"
            />
          </q-aside>
          <q-main style="padding: 16px; background: #fff;">
            <div style="font-size: 14px; color: #303133;">QMain — 主内容区域</div>
            <div style="margin-top: 8px; color: #909399; font-size: 13px;">flex: 1 自动撑满剩余空间</div>
          </q-main>
        </q-container>
        <q-footer height="40px" style="background: #f5f7fa; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #909399; border-top: 1px solid #e4e7ed;">
          QFooter
        </q-footer>
      </q-container>
    </div>
  </section>

  <section>
    <h2>QNavbar - 水平导航</h2>
    <q-navbar
      logo="QVue"
      :items="[{ text: '指南', link: '/guide' }, { text: '组件', link: '/components' }]"
      active-path="/components"
      height="56px"
      style="border: 1px solid var(--q-border-color-base, #dcdfe6); border-radius: 8px;"
    >
      <template #actions>
        <span style="font-size: 12px; color: #909399; padding-right: 8px;">actions 插槽</span>
      </template>
    </q-navbar>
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
