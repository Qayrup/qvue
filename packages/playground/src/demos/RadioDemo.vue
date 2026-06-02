<script setup lang="ts">
import { ref } from 'vue'

const radio1 = ref('a')
const radio2 = ref('b')
const radio3 = ref('北京')
const radio4 = ref('周报')
const radio5 = ref('opt1')
</script>

<template>
  <section>
    <h2>Radio - 独立使用</h2>
    <div class="demo-row">
      <q-radio v-model="radio1" value="a">选项 A</q-radio>
      <q-radio v-model="radio1" value="b">选项 B</q-radio>
      <q-radio v-model="radio1" value="c" disabled>选项 C</q-radio>
    </div>
    <p style="margin-top: 8px; color: #909399; font-size: 13px;">radio1 = {{ radio1 }}</p>
  </section>

  <section>
    <h2>Radio - 模板模式 + size/border</h2>
    <q-radio-group v-model="radio2" size="large" border>
      <q-radio value="a">大型 A</q-radio>
      <q-radio value="b">大型 B</q-radio>
      <q-radio value="c">大型 C</q-radio>
    </q-radio-group>
    <p style="margin-top: 8px; color: #909399; font-size: 13px;">radio2 = {{ radio2 }}</p>
  </section>

  <section>
    <h2>Radio - 数据驱动 button 主题</h2>
    <q-radio-group v-model="radio3" :options="['北京', '上海', '广州', '深圳']" theme="button" variant="outline" />
    <p style="margin-top: 12px; color: #909399; font-size: 13px;">outline: {{ radio3 }}</p>
    <q-radio-group v-model="radio4" :options="['日报', '周报', '月报']" theme="button" variant="filled" style="margin-top: 12px;" />
    <p style="margin-top: 8px; color: #909399; font-size: 13px;">filled: {{ radio4 }}</p>
  </section>

  <section>
    <h2>Radio - allowUncheck</h2>
    <q-radio-group v-model="radio5" allow-uncheck>
      <q-radio value="opt1">选项1 (点击可取消)</q-radio>
      <q-radio value="opt2">选项2</q-radio>
      <q-radio value="opt3">选项3</q-radio>
    </q-radio-group>
    <p style="margin-top: 8px; color: #909399; font-size: 13px;">radio5 = {{ radio5 || '(未选中)' }}</p>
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

.demo-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
