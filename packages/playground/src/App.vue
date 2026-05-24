<template>
  <div class="playground">
    <h1>QVue Component Library</h1>

    <section>
      <h2>Button - Types</h2>
      <div class="demo-row">
        <q-button type="default">Default</q-button>
        <q-button type="primary">Primary</q-button>
        <q-button type="success">Success</q-button>
        <q-button type="warning">Warning</q-button>
        <q-button type="danger">Danger</q-button>
        <q-button type="info">Info</q-button>
      </div>
    </section>

    <section>
      <h2>Button - Sizes</h2>
      <div class="demo-row">
        <q-button type="primary" size="large">Large</q-button>
        <q-button type="primary">Default</q-button>
        <q-button type="primary" size="small">Small</q-button>
      </div>
    </section>

    <section>
      <h2>Button - States</h2>
      <div class="demo-row">
        <q-button type="primary" disabled>Disabled</q-button>
        <q-button type="primary" loading>Loading</q-button>
      </div>
    </section>

    <section>
      <h2>Button - Shapes</h2>
      <div class="demo-row">
        <q-button type="primary" round>Round</q-button>
        <q-button type="primary" circle>OK</q-button>
      </div>
    </section>

    <section>
      <h2>Button - Variants</h2>
      <div class="demo-row">
        <q-button type="primary" plain>Plain</q-button>
        <q-button type="primary" text>Text</q-button>
        <q-button type="danger" text>Text Danger</q-button>
      </div>
    </section>

    <section>
      <h2>Button - Events</h2>
      <div class="demo-row">
        <q-button type="primary" @click="count++">Clicked {{ count }} times</q-button>
      </div>
    </section>

    <section>
      <h2>Table - 基础</h2>
      <q-table :data="tableData" :columns="tableColumns" />
    </section>

    <section>
      <h2>Table - Border & Stripe</h2>
      <q-table :data="tableData" :columns="tableColumns" stripe border />
    </section>

    <section>
      <h2>Table - Empty</h2>
      <q-table :data="[]" :columns="tableColumns" empty-text="没有数据" />
    </section>

    <section>
      <h2>Table - Loading</h2>
      <q-table :data="tableData" :columns="tableColumns" loading />
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

const tableData = [
  { id: 1, name: '张三', age: 28, city: '北京', status: '在线' },
  { id: 2, name: '李四', age: 35, city: '上海', status: '离线' },
  { id: 3, name: '王五', age: 22, city: '广州', status: '在线' },
  { id: 4, name: '赵六', age: 41, city: '深圳', status: '在线' },
  { id: 5, name: '孙七', age: 30, city: '杭州', status: '离线' },
]

const tableColumns = [
  { key: 'name', label: '姓名', width: 120 },
  { key: 'age', label: '年龄', width: 80, align: 'center' as const, sortable: true },
  { key: 'city', label: '城市', width: 120 },
  { key: 'status', label: '状态', width: 100, align: 'center' as const },
]
</script>

<style>
body {
  background: #f5f5f5;
  padding: 24px;
}

.playground {
  max-width: 960px;
  margin: 0 auto;
}

h1 {
  color: #303133;
  margin-bottom: 32px;
}

h2 {
  color: #606266;
  font-size: 16px;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e4e7ed;
}

section {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.demo-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
