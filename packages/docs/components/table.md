<script setup>
import { ref } from 'vue'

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

const selectionColumns = [
  { type: 'selection' },
  { key: 'name', label: '姓名', width: 120 },
  { key: 'age', label: '年龄', width: 80, align: 'center', sortable: true },
  { key: 'city', label: '城市', width: 120 },
  { key: 'status', label: '状态', width: 100, align: 'center' },
]

const indexColumns = [
  { type: 'index', label: '#', width: 60 },
  { key: 'name', label: '姓名', width: 120 },
  { key: 'age', label: '年龄', width: 80, align: 'center' },
  { key: 'city', label: '城市', width: 120 },
  { key: 'status', label: '状态', width: 100, align: 'center' },
]

const sortData = ref([...data])
const handleSortChange = ({ column, order }) => {
  console.log('sort changed:', column.key, order)
}
</script>

# Table 表格

用于展示多条结构类似的数据，支持排序、筛选、选择、固定列、展开行、树形数据、合并单元格等丰富功能。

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

## 尺寸

使用 `size` 属性控制表格大小。

<div style="max-width: 100%; overflow: auto; margin-bottom: 16px">
  <q-table :data="data" :columns="columns" size="large" border />
</div>

<div style="max-width: 100%; overflow: auto; margin-bottom: 16px">
  <q-table :data="data" :columns="columns" size="default" border />
</div>

<div style="max-width: 100%; overflow: auto">
  <q-table :data="data" :columns="columns" size="small" border />
</div>

```vue
<q-table :data="data" :columns="columns" size="large" />
<q-table :data="data" :columns="columns" size="default" />
<q-table :data="data" :columns="columns" size="small" />
```

## 加载与空状态

使用 `loading` 和 `empty-text` 属性，或通过 `empty` 插槽自定义。

<div style="max-width: 100%; overflow: auto; margin-bottom: 16px">
  <q-table :data="data" :columns="columns" loading />
</div>

<div style="max-width: 100%; overflow: auto">
  <q-table :data="[]" :columns="columns" empty-text="暂无记录" />
</div>

## 固定高度

使用 `height` 或 `maxHeight` 固定表格高度，表头自动吸顶。

<div style="max-width: 100%; overflow: auto">
  <q-table :data="data" :columns="columns" :max-height="200" border />
</div>

```vue
<q-table :data="data" :columns="columns" :max-height="200" />
```

## 排序

为列设置 `sortable: true` 启用排序，通过 `@sort-change` 监听排序变化。支持 `sort-method` 自定义排序逻辑和 `sort-by` 指定排序字段。

<div style="max-width: 100%; overflow: auto">
  <q-table :data="data" :columns="columns" border @sort-change="handleSortChange" />
</div>

## 多选

设置列 `type: 'selection'` 启用多选。支持 `selectable` 控制行是否可选、`reserve-selection` 跨数据更新保留选中。

<div style="max-width: 100%; overflow: auto">
  <q-table :data="data" :columns="selectionColumns" border />
</div>

```vue
<q-table :data="data" :columns="selectionColumns" border />
```

## 序号列

设置列 `type: 'index'` 启用序号列。可通过 `index` 属性自定义起始序号。

<div style="max-width: 100%; overflow: auto">
  <q-table :data="data" :columns="indexColumns" border />
</div>

```vue
<q-table :data="data" :columns="indexColumns" border />
```

## API

### Table Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 表格数据 | `Record<string, any>[]` | — |
| columns | 列配置 | `TableColumn[]` | — |
| stripe | 斑马纹 | `boolean` | `false` |
| border | 边框 | `boolean` | `false` |
| size | 尺寸 | `'large' \| 'default' \| 'small'` | `'default'` |
| fit | 列宽自适应容器 | `boolean` | `true` |
| showHeader | 是否显示表头 | `boolean` | `true` |
| tableLayout | CSS table-layout | `'fixed' \| 'auto'` | `'fixed'` |
| loading | 加载中 | `boolean` | `false` |
| emptyText | 空数据文案 | `string` | `'暂无数据'` |
| height | 固定高度 | `string \| number` | — |
| maxHeight | 最大高度 | `string \| number` | — |
| scrollbarAlwaysOn | 始终显示滚动条 | `boolean` | `false` |
| rowKey | 行唯一键 | `string` | `'id'` |
| highlightCurrentRow | 高亮当前行 | `boolean` | `false` |
| currentRowKey | 当前行 key | `string \| number` | — |
| defaultSort | 默认排序 | `{ prop: string; order: 'asc' \| 'desc' }` | — |
| tooltipEffect | tooltip 主题 | `'dark' \| 'light'` | `'dark'` |
| showSummary | 显示合计行 | `boolean` | `false` |
| sumText | 合计行首列文字 | `string` | `'合计'` |
| summaryMethod | 自定义合计方法 | `(params) => (string \| VNode)[]` | — |
| spanMethod | 行列合并方法 | `(data) => [number, number] \| void` | — |
| treeProps | 树形数据配置 | `{ children?: string; hasChildren?: string }` | — |
| defaultExpandAll | 默认展开全部 | `boolean` | `false` |
| expandRowKeys | 展开行 keys | `(string \| number)[]` | — |
| reserveSelection | 数据更新保留选中 | `boolean` | `false` |
| rowClassName | 行 class | `string \| ((data) => string)` | — |
| rowStyle | 行 style | `object \| ((data) => object)` | — |
| cellClassName | 单元格 class | `string \| ((data) => string)` | — |
| cellStyle | 单元格 style | `object \| ((data) => object)` | — |
| headerRowClassName | 表头行 class | `string \| ((data) => string)` | — |
| headerRowStyle | 表头行 style | `object \| ((data) => object)` | — |
| headerCellClassName | 表头单元格 class | `string \| ((data) => string)` | — |
| headerCellStyle | 表头单元格 style | `object \| ((data) => object)` | — |

### TableColumn

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| key | 字段名 | `string` | — |
| label | 列标题 | `string` | — |
| columnKey | 列唯一标识 | `string` | — |
| type | 列类型 | `'default' \| 'selection' \| 'index' \| 'expand'` | `'default'` |
| width | 列宽 | `string \| number` | — |
| minWidth | 最小列宽 | `string \| number` | — |
| align | 对齐方式 | `'left' \| 'center' \| 'right'` | `'left'` |
| headerAlign | 表头对齐 | `'left' \| 'center' \| 'right'` | — |
| fixed | 固定列 | `boolean \| 'left' \| 'right'` | — |
| sortable | 可排序 | `boolean \| 'custom'` | `false` |
| sortMethod | 自定义排序方法 | `(a, b) => number` | — |
| sortBy | 排序依据字段 | `string \| ((row) => any) \| string[]` | — |
| sortOrders | 排序顺序 | `SortOrder[]` | `['asc', 'desc', null]` |
| filters | 筛选选项 | `{ text: string; value: any }[]` | — |
| filterMethod | 自定义筛选方法 | `(value, row, column) => boolean` | — |
| filterMultiple | 是否多选筛选 | `boolean` | `true` |
| filteredValue | 已选筛选项 | `any[]` | — |
| resizable | 列宽可拖拽 | `boolean` | `false` |
| showOverflowTooltip | 溢出显示 tooltip | `boolean` | `false` |
| className | 列 class | `string` | — |
| labelClassName | 表头 class | `string` | — |
| index | 序号起始/函数 | `number \| ((i) => number \| string)` | — |
| selectable | 是否可选 | `(row, index) => boolean` | — |
| formatter | 格式化函数 | `(row, col, value, index) => string \| VNode` | — |
| renderHeader | 自定义表头渲染 | `(data) => VNode \| string` | — |
| children | 多级表头子列 | `TableColumn[]` | — |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| sort-change | 排序变化 | `{ column, prop, order }` |
| select | 单选 | `{ selection, row }` |
| select-all | 全选 | `{ selection }` |
| selection-change | 选中变化 | `{ selection }` |
| cell-mouse-enter | 单元格 hover | `{ row, column, cell, event }` |
| cell-mouse-leave | 单元格 hover 离开 | `{ row, column, cell, event }` |
| cell-click | 单元格点击 | `{ row, column, cell, event }` |
| cell-dblclick | 单元格双击 | `{ row, column, cell, event }` |
| cell-contextmenu | 单元格右键 | `{ row, column, cell, event }` |
| row-click | 行点击 | `{ row, column, event }` |
| row-dblclick | 行双击 | `{ row, column, event }` |
| row-contextmenu | 行右键 | `{ row, column, event }` |
| header-click | 表头点击 | `{ column, event }` |
| header-contextmenu | 表头右键 | `{ column, event }` |
| header-dragend | 列宽拖拽结束 | `{ column, newWidth, oldWidth }` |
| filter-change | 筛选变化 | `{ column, values }` |
| current-change | 当前行变化 | `{ currentRow, oldCurrentRow }` |
| expand-change | 展开行变化 | `{ row, expanded }` |

### Slots

| 插槽名 | 说明 | 作用域 |
|--------|------|--------|
| `[column.key]` | 自定义列内容 | `{ row, column, index }` |
| empty | 空数据自定义 | — |
| append | 表格尾部追加 | — |

### Methods (通过 ref 调用)

| 方法 | 说明 |
|------|------|
| clearSelection() | 清空选中 |
| toggleRowSelection(row, selected?) | 切换行选中 |
| toggleAllSelection() | 切换全选 |
| toggleRowExpansion(row, expanded?) | 切换行展开 |
| setCurrentRow(row) | 设置当前行 |
| clearSort() | 清空排序 |
| clearFilter(columnKey?) | 清空筛选 |
| doLayout() | 重新布局 |
| sort(prop, order) | 手动排序 |
| scrollTo({ top?, left? }) | 滚动到指定位置 |
| setScrollTop(top) | 设置垂直滚动 |
| setScrollLeft(left) | 设置水平滚动 |
