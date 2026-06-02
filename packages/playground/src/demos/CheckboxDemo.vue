<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const cb1 = ref(true)
const cb2 = ref(false)
const cb3 = ref(true)

const checkAllVal = ref(false)
const checkedCities = ref<string[]>(['bj', 'sh'])
const isIndeterminateVal = computed(() => checkedCities.value.length > 0 && checkedCities.value.length < 3)

function onCheckAllChange(val: boolean) {
  checkedCities.value = val ? ['bj', 'sh', 'gz'] : []
}
watch([checkedCities, () => checkAllVal.value], ([cities]) => {
  if (cities.length === 3) checkAllVal.value = true
  else if (cities.length === 0) checkAllVal.value = false
})

const checkedLimit = ref<string[]>(['a'])
const checkedBtns = ref<string[]>(['bj'])
const checkboxOptions = [
  { label: '北京', value: 'bj' },
  { label: '上海', value: 'sh' },
  { label: '广州', value: 'gz', disabled: true },
  { label: '深圳', value: 'sz' },
]
</script>

<template>
  <section>
    <h2>Checkbox - 独立使用</h2>
    <div class="demo-row">
      <q-checkbox v-model="cb1">默认</q-checkbox>
      <q-checkbox v-model="cb2" disabled>禁用</q-checkbox>
      <q-checkbox v-model="cb3" disabled>选中禁用</q-checkbox>
    </div>
    <p style="margin-top: 8px; color: #909399; font-size: 13px;">
      cb1={{ cb1 }}, cb2={{ cb2 }}, cb3={{ cb3 }}
    </p>
  </section>

  <section>
    <h2>Checkbox - indeterminate (全选)</h2>
    <div class="demo-row">
      <q-checkbox v-model="checkAllVal" :indeterminate="isIndeterminateVal" @change="onCheckAllChange">全选</q-checkbox>
      <q-checkbox-group v-model="checkedCities">
        <q-checkbox value="bj" border>北京</q-checkbox>
        <q-checkbox value="sh" border>上海</q-checkbox>
        <q-checkbox value="gz" border>广州</q-checkbox>
        <q-checkbox value="sz" border disabled>深圳</q-checkbox>
      </q-checkbox-group>
    </div>
    <p style="margin-top: 8px; color: #909399; font-size: 13px;">选中: {{ checkedCities.join(', ') || '无' }}</p>
  </section>

  <section>
    <h2>Checkbox - min/max</h2>
    <q-checkbox-group v-model="checkedLimit" :min="1" :max="2" border>
      <q-checkbox value="a">选项 A</q-checkbox>
      <q-checkbox value="b">选项 B</q-checkbox>
      <q-checkbox value="c">选项 C</q-checkbox>
      <q-checkbox value="d">选项 D</q-checkbox>
    </q-checkbox-group>
    <p style="margin-top: 8px; color: #909399; font-size: 13px;">最低1个 最多2个: {{ checkedLimit.join(', ') }}</p>
  </section>

  <section>
    <h2>Checkbox - 数据驱动 + 按钮主题</h2>
    <q-checkbox-group v-model="checkedBtns" :options="checkboxOptions" theme="button" />
    <p style="margin-top: 8px; color: #909399; font-size: 13px;">选中: {{ checkedBtns.join(', ') }}</p>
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
