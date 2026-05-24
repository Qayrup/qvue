<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

# Button 按钮

常用的操作按钮。

## 基础用法

使用 `type` 属性定义按钮类型。

<div class="demo-row">
  <q-button>Default</q-button>
  <q-button type="primary">Primary</q-button>
  <q-button type="success">Success</q-button>
  <q-button type="warning">Warning</q-button>
  <q-button type="danger">Danger</q-button>
  <q-button type="info">Info</q-button>
</div>

```vue
<q-button>Default</q-button>
<q-button type="primary">Primary</q-button>
<q-button type="success">Success</q-button>
<q-button type="warning">Warning</q-button>
<q-button type="danger">Danger</q-button>
<q-button type="info">Info</q-button>
```

## 尺寸

使用 `size` 属性控制按钮大小。

<div class="demo-row">
  <q-button type="primary" size="large">Large</q-button>
  <q-button type="primary">Default</q-button>
  <q-button type="primary" size="small">Small</q-button>
</div>

```vue
<q-button type="primary" size="large">Large</q-button>
<q-button type="primary">Default</q-button>
<q-button type="primary" size="small">Small</q-button>
```

## 禁用状态

使用 `disabled` 属性禁用按钮。

<div class="demo-row">
  <q-button type="primary" disabled>Disabled</q-button>
  <q-button type="primary" loading>Loading</q-button>
</div>

```vue
<q-button type="primary" disabled>Disabled</q-button>
<q-button type="primary" loading>Loading</q-button>
```

## 圆角与圆形

使用 `round` 和 `circle` 属性。

<div class="demo-row">
  <q-button type="primary" round>Round</q-button>
  <q-button type="primary" circle>OK</q-button>
</div>

```vue
<q-button type="primary" round>Round</q-button>
<q-button type="primary" circle>OK</q-button>
```

## 朴素与文本

使用 `plain` 和 `text` 属性。

<div class="demo-row">
  <q-button type="primary" plain>Plain</q-button>
  <q-button type="primary" text>Text</q-button>
  <q-button type="danger" text>Text Danger</q-button>
</div>

```vue
<q-button type="primary" plain>Plain</q-button>
<q-button type="primary" text>Text</q-button>
<q-button type="danger" text>Text Danger</q-button>
```

## 事件

点击按钮触发 `click` 事件。

<div class="demo-row">
  <q-button type="primary" @click="count++">Clicked {{ count }} times</q-button>
</div>

```vue
<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<template>
  <q-button type="primary" @click="count++">
    Clicked {{ count }} times
  </q-button>
</template>
```

## API

### Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| type | 按钮类型 | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'default'` | `'default'` |
| size | 按钮尺寸 | `'large' \| 'default' \| 'small'` | `'default'` |
| disabled | 是否禁用 | `boolean` | `false` |
| loading | 是否加载中 | `boolean` | `false` |
| round | 是否圆角 | `boolean` | `false` |
| circle | 是否圆形 | `boolean` | `false` |
| plain | 是否朴素 | `boolean` | `false` |
| text | 是否文本 | `boolean` | `false` |
| nativeType | 原生 type 属性 | `'button' \| 'submit' \| 'reset'` | `'button'` |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| click | 点击事件 | `MouseEvent` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 按钮文本 |
| icon | 图标 |
| loading | 加载中图标 |
