<script setup lang="ts">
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

<template>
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
