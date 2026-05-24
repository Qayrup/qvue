<script setup>
const data = [
  { id: 1, name: '张三', age: 28, city: '北京', status: '在线' },
  { id: 2, name: '李四', age: 35, city: '上海', status: '离线' },
  { id: 3, name: '王五', age: 22, city: '广州', status: '在线' },
  { id: 4, name: '赵六', age: 41, city: '深圳', status: '在线' },
  { id: 5, name: '孙七', age: 30, city: '杭州', status: '离线' },
]

const columns = [
  { key: 'name', label: '姓名', width: 120 },
  { key: 'age', label: '年龄', width: 80, align: 'center', sortable: true },
  { key: 'city', label: '城市', width: 120 },
  { key: 'status', label: '状态', width: 100, align: 'center' },
]
</script>

# Table 表格

用于展示多条结构类似的数据。

## 基础用法

通过 `data` 和 `columns` 定义表格。

<div style="max-width: 100%; overflow: auto">
  <q-table :data="data" :columns="columns" />
</div>

```vue
<q-table :data="data" :columns="columns" />
```

```ts
const columns = [
  { key: 'name', label: '姓名', width: 120 },
  { key: 'age', label: '年龄', width: 80, align: 'center', sortable: true },
  { key: 'city', label: '城市', width: 120 },
  { key: 'status', label: '状态', width: 100, align: 'center' },
]
```

## 边框与斑马纹

使用 `border` 和 `stripe` 属性。

<div style="max-width: 100%; overflow: auto">
  <q-table :data="data" :columns="columns" border stripe />
</div>

```vue
<q-table :data="data" :columns="columns" border stripe />
```

## 加载与空状态

使用 `loading` 和 `empty-text` 属性。

<div style="max-width: 100%; overflow: auto; margin-bottom: 16px">
  <q-table :data="data" :columns="columns" loading />
</div>

<div style="max-width: 100%; overflow: auto">
  <q-table :data="[]" :columns="columns" empty-text="暂无记录" />
</div>

## 排序

为列设置 `sortable: true` 启用排序，通过 `@sort-change` 监听排序变化。

<div style="max-width: 100%; overflow: auto">
  <q-table :data="data" :columns="columns" border />
</div>

## API

### Table Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 表格数据 | `Record<string, any>[]` | — |
| columns | 列配置 | `TableColumn[]` | — |
| stripe | 斑马纹 | `boolean` | `false` |
| border | 边框 | `boolean` | `false` |
| loading | 加载中 | `boolean` | `false` |
| emptyText | 空数据文案 | `string` | `'暂无数据'` |
| maxHeight | 最大高度（固定表头） | `string \| number` | — |
| rowKey | 行 key | `string` | `'id'` |

### TableColumn

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| key | 字段名 | `string` | — |
| label | 列标题 | `string` | — |
| width | 列宽 | `string \| number` | — |
| minWidth | 最小列宽 | `string \| number` | — |
| align | 对齐方式 | `'left' \| 'center' \| 'right'` | `'left'` |
| sortable | 可排序 | `boolean` | `false` |
| formatter | 格式化函数 | `(row, col, value, index) => string` | — |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| sort-change | 排序变化 | `{ column: TableColumn, order: 'asc' \| 'desc' \| null }` |

### Slots

| 插槽名 | 说明 | 作用域 |
|--------|------|--------|
| `[column.key]` | 自定义列内容 | `{ row, column, index }` |
