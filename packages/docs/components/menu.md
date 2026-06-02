<script setup>
import { ref, h } from 'vue'

const activeIndex = ref('1')
const horizontalIndex = ref('1')
const dataIndex = ref('1')
const darkIndex = ref('1')
const collapsedIndex = ref('1')

const menuItems = [
  { key: '1', label: '导航一' },
  { key: '2', label: '导航二', disabled: true },
  { key: '3', label: '导航三', children: [
    { key: '3-1', label: '选项 1' },
    { key: '3-2', label: '选项 2' },
  ]},
  { key: '4', label: '导航四', type: 'group', groupTitle: '分组一', children: [
    { key: '4-1', label: '选项 1' },
    { key: '4-2', label: '选项 2' },
  ]},
]
</script>

# Menu 菜单

为页面和功能提供导航菜单。

## 基础用法

垂直菜单，支持子菜单和菜单项分组。

<div class="demo-row">
  <q-menu v-model="activeIndex" style="width: 240px;">
    <q-menu-item index="1" title="导航一" />
    <q-sub-menu index="2" title="导航二">
      <q-menu-item index="2-1" title="选项 1" />
      <q-menu-item index="2-2" title="选项 2" />
    </q-sub-menu>
    <q-menu-item-group title="分组一">
      <q-menu-item index="3-1" title="选项 1" />
      <q-menu-item index="3-2" title="选项 2" />
    </q-menu-item-group>
    <q-menu-item index="4" title="导航四" disabled />
  </q-menu>
</div>

```vue
<q-menu v-model="activeIndex">
  <q-menu-item index="1" title="导航一" />
  <q-sub-menu index="2" title="导航二">
    <q-menu-item index="2-1" title="选项 1" />
    <q-menu-item index="2-2" title="选项 2" />
  </q-sub-menu>
  <q-menu-item-group title="分组一">
    <q-menu-item index="3-1" title="选项 1" />
    <q-menu-item index="3-2" title="选项 2" />
  </q-menu-item-group>
  <q-menu-item index="4" title="导航四" disabled />
</q-menu>
```

## 水平模式

设置 `mode="horizontal"` 切换为水平菜单。

<div class="demo-row">
  <q-menu v-model="horizontalIndex" mode="horizontal">
    <q-menu-item index="1" title="导航一" />
    <q-sub-menu index="2" title="导航二">
      <q-menu-item index="2-1" title="选项 1" />
      <q-menu-item index="2-2" title="选项 2" />
    </q-sub-menu>
    <q-menu-item index="3" title="导航三" />
    <q-menu-item index="4" title="导航四" disabled />
  </q-menu>
</div>

```vue
<q-menu v-model="activeIndex" mode="horizontal">
  <q-menu-item index="1" title="导航一" />
  <q-sub-menu index="2" title="导航二">
    <q-menu-item index="2-1" title="选项 1" />
  </q-sub-menu>
  ...
</q-menu>
```

## 深色主题

设置 `theme="dark"` 切换为深色主题。

<div class="demo-row">
  <q-menu v-model="darkIndex" theme="dark" style="width: 240px;">
    <q-menu-item index="1" title="导航一" />
    <q-sub-menu index="2" title="导航二">
      <q-menu-item index="2-1" title="选项 1" />
      <q-menu-item index="2-2" title="选项 2" />
    </q-sub-menu>
    <q-menu-item index="3" title="导航三" />
  </q-menu>
</div>

```vue
<q-menu v-model="activeIndex" theme="dark">
  <q-menu-item index="1" title="导航一" />
  ...
</q-menu>
```

## 折叠模式

设置 `collapsed` 属性折叠菜单，hover 时展开子菜单。

<div class="demo-row">
  <q-menu v-model="collapsedIndex" collapsed style="width: auto;">
    <q-menu-item index="1" title="导航一" />
    <q-sub-menu index="2" title="导航二">
      <q-menu-item index="2-1" title="选项 1" />
      <q-menu-item index="2-2" title="选项 2" />
    </q-sub-menu>
    <q-menu-item index="3" title="导航三" />
  </q-menu>
</div>

```vue
<q-menu v-model="activeIndex" collapsed>
  <q-menu-item index="1" title="导航一" />
  <q-sub-menu index="2" title="导航二">
    <q-menu-item index="2-1" title="选项 1" />
  </q-sub-menu>
</q-menu>
```

## 数据驱动

使用 `items` 属性以数据方式驱动菜单。

<div class="demo-row">
  <q-menu v-model="dataIndex" :items="menuItems" style="width: 240px;" />
</div>

```vue
<q-menu
  v-model="activeIndex"
  :items="[
    { key: '1', label: '导航一' },
    { key: '2', label: '导航二', disabled: true },
    { key: '3', label: '导航三', children: [
      { key: '3-1', label: '选项 1' },
    ]},
  ]"
/>
```

## 手风琴模式

设置 `uniqueOpened` 属性，同一时间只展开一个子菜单。

<div class="demo-row">
  <q-menu v-model="activeIndex" uniqueOpened style="width: 240px;">
    <q-sub-menu index="1" title="导航一">
      <q-menu-item index="1-1" title="选项 1" />
      <q-menu-item index="1-2" title="选项 2" />
    </q-sub-menu>
    <q-sub-menu index="2" title="导航二">
      <q-menu-item index="2-1" title="选项 1" />
      <q-menu-item index="2-2" title="选项 2" />
    </q-sub-menu>
    <q-menu-item index="3" title="导航三" />
  </q-menu>
</div>

```vue
<q-menu v-model="activeIndex" uniqueOpened>
  <q-sub-menu index="1" title="导航一">
    <q-menu-item index="1-1" title="选项 1" />
  </q-sub-menu>
  <q-sub-menu index="2" title="导航二">
    <q-menu-item index="2-1" title="选项 1" />
  </q-sub-menu>
</q-menu>
```

## Menu API

### Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 当前激活的 index (v-model) | `string \| number` | — |
| defaultActive | 默认激活的 index | `string \| number` | — |
| defaultOpeneds | 默认展开的 sub-menu index 数组 | `(string \| number)[]` | — |
| mode | 菜单模式 | `'vertical' \| 'horizontal'` | `'vertical'` |
| collapsed | 是否折叠 | `boolean` | `false` |
| theme | 主题 | `'light' \| 'dark'` | `'light'` |
| uniqueOpened | 是否手风琴模式 | `boolean` | `false` |
| menuTrigger | 子菜单触发方式 | `'hover' \| 'click'` | `'hover'` |
| router | 是否启用路由模式 | `boolean` | `false` |
| collapseTransition | 是否启用折叠动画 | `boolean` | — |
| ellipsis | 是否溢出省略 | `boolean` | — |
| items | 数据驱动菜单项 | `MenuItemData[]` | — |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| update:modelValue | 激活项变化 | `string \| number` |
| select | 选择菜单项时触发 | `index, indexPath, item` |
| open | sub-menu 展开时触发 | `index, indexPath` |
| close | sub-menu 收起时触发 | `index, indexPath` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | MenuItem / SubMenu / MenuItemGroup |

## MenuItem API

### Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| index | 唯一标识 | `string \| number` | — |
| disabled | 是否禁用 | `boolean` | `false` |
| route | vue-router 路由对象 | `string \| RouteLocationRaw` | — |
| href | 原生链接 | `string` | — |
| target | 链接打开方式 | `string` | — |
| icon | 图标组件 | `Component` | — |

## SubMenu API

### Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| index | 唯一标识 | `string \| number` | — |
| title | 标题 | `string` | — |
| disabled | 是否禁用 | `boolean` | `false` |
| icon | 图标组件 | `Component` | — |
| popperOffset | 弹出层偏移 | `number` | — |
| teleported | 弹出层是否使用 teleport | `boolean` | — |

## MenuItemGroup API

### Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 分组标题 | `string` | — |
