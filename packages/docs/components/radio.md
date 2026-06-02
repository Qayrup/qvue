<script setup>
import { ref } from 'vue'

const radio = ref('beijing')
const radio2 = ref('')
const radioGroup = ref('beijing')
const buttonGroup = ref('beijing')
const filledGroup = ref('beijing')
const uncheckGroup = ref('beijing')

const radioOptions = [
  { value: 'beijing', label: '北京' },
  { value: 'shanghai', label: '上海' },
  { value: 'guangzhou', label: '广州' },
  { value: 'shenzhen', label: '深圳' },
]
</script>

# Radio 单选框

在一组备选项中进行单选。

## 基础用法

使用 `v-model` 绑定选中值。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 8px;">
  <q-radio v-model="radio" value="beijing" label="北京" />
  <q-radio v-model="radio" value="shanghai" label="上海" />
  <q-radio v-model="radio" value="guangzhou" label="广州" />
</div>

```vue
<q-radio v-model="radio" value="beijing" label="北京" />
<q-radio v-model="radio" value="shanghai" label="上海" />
<q-radio v-model="radio" value="guangzhou" label="广州" />
```

## 禁用状态

使用 `disabled` 属性禁用单选框。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 8px;">
  <q-radio v-model="radio2" value="beijing" label="北京" disabled />
  <q-radio v-model="radio2" value="shanghai" label="上海" disabled />
</div>

```vue
<q-radio v-model="radio" value="beijing" label="北京" disabled />
<q-radio v-model="radio" value="shanghai" label="上海" disabled />
```

## 单选框组

使用 `<q-radio-group>` 包装多个 Radio，统一管理选中状态。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 8px;">
  <q-radio-group v-model="radioGroup">
    <q-radio value="beijing" label="北京" />
    <q-radio value="shanghai" label="上海" />
    <q-radio value="guangzhou" label="广州" />
  </q-radio-group>
</div>

```vue
<q-radio-group v-model="radioGroup">
  <q-radio value="beijing" label="北京" />
  <q-radio value="shanghai" label="上海" />
  <q-radio value="guangzhou" label="广州" />
</q-radio-group>
```

## 带边框

使用 `border` 属性为 Radio 添加边框。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 8px;">
  <q-radio-group v-model="radioGroup">
    <q-radio value="beijing" label="北京" border />
    <q-radio value="shanghai" label="上海" border />
    <q-radio value="guangzhou" label="广州" border />
  </q-radio-group>
</div>

```vue
<q-radio-group v-model="radioGroup">
  <q-radio value="beijing" label="北京" border />
  <q-radio value="shanghai" label="上海" border />
  <q-radio value="guangzhou" label="广州" border />
</q-radio-group>
```

## 按钮样式

使用 `theme="button"` 将单选框切换为按钮样式。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 16px;">
  <q-radio-group v-model="buttonGroup" theme="button">
    <q-radio value="beijing" label="北京" />
    <q-radio value="shanghai" label="上海" />
    <q-radio value="guangzhou" label="广州" />
    <q-radio value="shenzhen" label="深圳" />
  </q-radio-group>
  <q-radio-group v-model="filledGroup" theme="button" variant="filled">
    <q-radio value="beijing" label="北京" />
    <q-radio value="shanghai" label="上海" />
    <q-radio value="guangzhou" label="广州" />
    <q-radio value="shenzhen" label="深圳" />
  </q-radio-group>
</div>

```vue
<!-- outline 风格 -->
<q-radio-group v-model="group" theme="button">
  <q-radio value="beijing" label="北京" />
  ...
</q-radio-group>

<!-- filled 风格 -->
<q-radio-group v-model="group" theme="button" variant="filled">
  <q-radio value="beijing" label="北京" />
  ...
</q-radio-group>
```

## 允许取消选中

使用 `allowUncheck` 属性允许再次点击时取消选中。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 8px;">
  <q-radio-group v-model="uncheckGroup" allowUncheck>
    <q-radio value="beijing" label="北京" />
    <q-radio value="shanghai" label="上海" />
    <q-radio value="guangzhou" label="广州" />
  </q-radio-group>
</div>

```vue
<q-radio-group v-model="group" allowUncheck>
  <q-radio value="beijing" label="北京" />
  <q-radio value="shanghai" label="上海" />
  <q-radio value="guangzhou" label="广州" />
</q-radio-group>
```

## 数据驱动

使用 `options` 属性直接传入数据源。

<div class="demo-row" style="flex-direction: column; align-items: flex-start; gap: 8px;">
  <q-radio-group v-model="buttonGroup" :options="radioOptions" />
</div>

```vue
<q-radio-group
  v-model="group"
  :options="[
    { value: 'beijing', label: '北京' },
    { value: 'shanghai', label: '上海' },
  ]"
/>
```

## Radio API

### Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 选中值 (v-model) | `string \| number \| boolean` | — |
| value | Radio 的值 | `string \| number \| boolean` | — |
| label | 文本内容 | `string` | — |
| disabled | 是否禁用 | `boolean` | `false` |
| border | 是否带边框 | `boolean` | `false` |
| size | 尺寸 | `'large' \| 'default' \| 'small'` | `'default'` |
| name | 原生 name 属性 | `string` | — |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| update:modelValue | 绑定值变化 | `string \| number \| boolean` |
| change | 值变化时触发 | `string \| number \| boolean` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义文本内容 |

## RadioGroup API

### Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 选中值 (v-model) | `string \| number \| boolean` | — |
| disabled | 是否禁用 | `boolean` | `false` |
| size | 尺寸 | `'large' \| 'default' \| 'small'` | `'default'` |
| allowUncheck | 是否允许取消选中 | `boolean` | `false` |
| border | 是否带边框 | `boolean` | `false` |
| theme | 主题样式 | `'radio' \| 'button'` | `'radio'` |
| variant | 按钮变体 | `'outline' \| 'filled'` | `'outline'` |
| options | 数据源 | `RadioOption[]` | — |
| props | 选项字段映射 | `{ value, label, disabled }` | — |
| name | 原生 name 属性 | `string` | — |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| update:modelValue | 绑定值变化 | `string \| number \| boolean` |
| change | 值变化时触发 | `string \| number \| boolean` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | Radio 子项 |
