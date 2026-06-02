<script setup>
import { ref } from 'vue'

const checked = ref(true)
const checked2 = ref(false)
const cities = ref(['beijing'])
const checkAll = ref(false)
const indeterminate = ref(false)

function handleCheckAll(val) {
  cities.value = val ? ['beijing', 'shanghai', 'guangzhou'] : []
  indeterminate.value = false
}
function handleCityChange(val) {
  checked2.value = val.length === 3
  indeterminate.value = val.length > 0 && val.length < 3
}

const buttonGroup = ref(['beijing'])
const buttonOptions = [
  { value: 'beijing', label: '北京' },
  { value: 'shanghai', label: '上海' },
  { value: 'guangzhou', label: '广州' },
  { value: 'shenzhen', label: '深圳' },
]

const minMaxGroup = ref(['beijing'])
</script>

# Checkbox 多选框

一组备选项中进行多选。

## 基础用法

使用 `v-model` 绑定选中状态。

<div class="demo-row">
  <q-checkbox v-model="checked" label="Option" />
</div>

```vue
<q-checkbox v-model="checked" label="Option" />
```

## 禁用状态

使用 `disabled` 属性禁用复选框。

<div class="demo-row">
  <q-checkbox v-model="checked" label="Checked" disabled />
  <q-checkbox v-model="checked2" label="Unchecked" disabled />
</div>

```vue
<q-checkbox v-model="checked" label="Checked" disabled />
<q-checkbox v-model="checked2" label="Unchecked" disabled />
```

## indeterminate 状态

使用 `indeterminate` 属性设置半选状态，常用于全选场景。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 12px;">
  <q-checkbox v-model="checkAll" :indeterminate="indeterminate" label="全选" @change="handleCheckAll" />
  <div style="padding-left: 24px; display: flex; flex-direction: column; gap: 8px;">
    <q-checkbox v-model="cities" value="beijing" label="北京" @change="handleCityChange" />
    <q-checkbox v-model="cities" value="shanghai" label="上海" @change="handleCityChange" />
    <q-checkbox v-model="cities" value="guangzhou" label="广州" @change="handleCityChange" />
  </div>
</div>

```vue
<q-checkbox v-model="checkAll" :indeterminate="indeterminate" label="全选" @change="handleCheckAll" />
<q-checkbox v-model="cities" value="beijing" label="北京" />
<q-checkbox v-model="cities" value="shanghai" label="上海" />
<q-checkbox v-model="cities" value="guangzhou" label="广州" />
```

## 多选组

使用 `<q-checkbox-group>` 包装多个 Checkbox，适用于从一组数据中选择多个值。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 8px;">
  <q-checkbox-group v-model="cities">
    <q-checkbox value="beijing" label="北京" />
    <q-checkbox value="shanghai" label="上海" />
    <q-checkbox value="guangzhou" label="广州" />
  </q-checkbox-group>
</div>

```vue
<q-checkbox-group v-model="cities">
  <q-checkbox value="beijing" label="北京" />
  <q-checkbox value="shanghai" label="上海" />
  <q-checkbox value="guangzhou" label="广州" />
</q-checkbox-group>
```

## 数量限制

使用 `min` 和 `max` 属性限制可选数量。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 8px;">
  <q-checkbox-group v-model="minMaxGroup" :min="1" :max="2">
    <q-checkbox value="beijing" label="北京" />
    <q-checkbox value="shanghai" label="上海" />
    <q-checkbox value="guangzhou" label="广州" />
    <q-checkbox value="shenzhen" label="深圳" />
  </q-checkbox-group>
</div>

```vue
<q-checkbox-group v-model="group" :min="1" :max="2">
  <q-checkbox value="beijing" label="北京" />
  <q-checkbox value="shanghai" label="上海" />
  <q-checkbox value="guangzhou" label="广州" />
  <q-checkbox value="shenzhen" label="深圳" />
</q-checkbox-group>
```

## 按钮样式

使用 `theme="button"` 将复选框切换为按钮样式，配合 `variant` 控制风格。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 16px;">
  <q-checkbox-group v-model="buttonGroup" theme="button">
    <q-checkbox value="beijing" label="北京" />
    <q-checkbox value="shanghai" label="上海" />
    <q-checkbox value="guangzhou" label="广州" />
    <q-checkbox value="shenzhen" label="深圳" />
  </q-checkbox-group>
  <q-checkbox-group v-model="buttonGroup" theme="button" variant="filled">
    <q-checkbox value="beijing" label="北京" />
    <q-checkbox value="shanghai" label="上海" />
    <q-checkbox value="guangzhou" label="广州" />
    <q-checkbox value="shenzhen" label="深圳" />
  </q-checkbox-group>
</div>

```vue
<!-- outline 风格 -->
<q-checkbox-group v-model="group" theme="button">
  <q-checkbox value="beijing" label="北京" />
  ...
</q-checkbox-group>

<!-- filled 风格 -->
<q-checkbox-group v-model="group" theme="button" variant="filled">
  <q-checkbox value="beijing" label="北京" />
  ...
</q-checkbox-group>
```

## 数据驱动

使用 `options` 属性直接传入数据源。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 8px;">
  <q-checkbox-group v-model="buttonGroup" :options="buttonOptions" />
</div>

```vue
<q-checkbox-group
  v-model="group"
  :options="[
    { value: 'beijing', label: '北京' },
    { value: 'shanghai', label: '上海' },
  ]"
/>
```

## Checkbox API

### Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 选中状态 (v-model) | `boolean` | `false` |
| value | Checkbox 的值 | `string \| number \| boolean` | — |
| label | 文本内容 | `string` | — |
| disabled | 是否禁用 | `boolean` | `false` |
| indeterminate | 是否半选状态 | `boolean` | `false` |
| border | 是否带边框 | `boolean` | `false` |
| size | 尺寸 | `'large' \| 'default' \| 'small'` | `'default'` |
| name | 原生 name 属性 | `string` | — |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| update:modelValue | 绑定值变化 | `boolean` |
| change | 值变化时触发 | `boolean` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义文本内容 |

## CheckboxGroup API

### Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 选中值数组 (v-model) | `(string \| number)[]` | `[]` |
| disabled | 是否禁用 | `boolean` | `false` |
| size | 尺寸 | `'large' \| 'default' \| 'small'` | `'default'` |
| min | 最少可选数量 | `number` | — |
| max | 最多可选数量 | `number` | — |
| border | 是否带边框 | `boolean` | `false` |
| theme | 主题样式 | `'checkbox' \| 'button'` | `'checkbox'` |
| variant | 按钮变体 | `'outline' \| 'filled'` | `'outline'` |
| options | 数据源 | `CheckboxOption[]` | — |
| props | 选项字段映射 | `{ value, label, disabled }` | — |
| name | 原生 name 属性 | `string` | — |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| update:modelValue | 绑定值变化 | `(string \| number)[]` |
| change | 值变化时触发 | `(string \| number)[]` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | Checkbox 子项 |
