<template>
  <div class="q-table-wrapper" :style="{ maxHeight: formatHeight }">
    <div v-if="loading" class="q-table__loading">
      <div class="q-table__loading-spinner" />
    </div>

    <table
      :class="[
        'q-table',
        { 'q-table--stripe': stripe, 'q-table--border': border },
      ]"
    >
      <thead class="q-table__header">
        <tr>
          <th
            v-for="col in columns"
            :key="col.key"
            :class="headerCellClasses(col)"
            :style="cellWidth(col)"
          >
            <div class="q-table__header-cell">
              <span>{{ col.label }}</span>
              <span v-if="col.sortable" class="q-table__sort" @click="toggleSort(col)">
                <span
                  class="q-table__sort-asc"
                  :class="{ 'is-active': sortColumn === col.key && sortOrder === 'asc' }"
                >&#9650;</span>
                <span
                  class="q-table__sort-desc"
                  :class="{ 'is-active': sortColumn === col.key && sortOrder === 'desc' }"
                >&#9660;</span>
              </span>
            </div>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-if="sortedData.length === 0">
          <td :colspan="columns.length" class="q-table__empty">
            {{ emptyText }}
          </td>
        </tr>
        <tr
          v-for="(row, rowIndex) in sortedData"
          :key="row[rowKey] ?? rowIndex"
        >
          <td
            v-for="col in columns"
            :key="col.key"
            :class="cellClasses(col)"
            :style="cellWidth(col)"
          >
            <slot
              :name="col.key"
              :row="row"
              :column="col"
              :index="rowIndex"
            >
              {{ renderCell(row, col, rowIndex) }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import type { TableProps, TableEmits, TableColumn, ColumnAlign } from './index'

defineOptions({ name: 'QTable' })

const props = withDefaults(defineProps<TableProps>(), {
  stripe: false,
  border: false,
  loading: false,
  emptyText: '暂无数据',
  rowKey: 'id',
})

const emit = defineEmits<TableEmits>()

const sortColumn = ref<string | null>(null)
const sortOrder = ref<'asc' | 'desc' | null>(null)

const formatHeight = computed(() => {
  const h = props.maxHeight
  if (h === undefined) return undefined
  return typeof h === 'number' ? `${h}px` : h
})

const sortedData = computed(() => {
  if (!sortColumn.value || !sortOrder.value) return props.data

  return [...props.data].sort((a, b) => {
    const va = a[sortColumn.value!]
    const vb = b[sortColumn.value!]
    const factor = sortOrder.value === 'asc' ? 1 : -1

    if (typeof va === 'number' && typeof vb === 'number') {
      return (va - vb) * factor
    }
    return String(va).localeCompare(String(vb)) * factor
  })
})

function toggleSort(col: TableColumn) {
  if (sortColumn.value !== col.key) {
    sortColumn.value = col.key
    sortOrder.value = 'asc'
  } else if (sortOrder.value === 'asc') {
    sortOrder.value = 'desc'
  } else {
    sortColumn.value = null
    sortOrder.value = null
  }
  emit('sort-change', { column: col, order: sortOrder.value })
}

function renderCell(row: Record<string, any>, col: TableColumn, index: number) {
  const value = row[col.key]
  if (col.formatter) {
    return col.formatter(row, col, value, index)
  }
  return value ?? ''
}

function cellWidth(col: TableColumn) {
  const style: Record<string, string> = {}
  if (col.width) {
    style.width = typeof col.width === 'number' ? `${col.width}px` : col.width
  }
  if (col.minWidth) {
    style.minWidth = typeof col.minWidth === 'number' ? `${col.minWidth}px` : col.minWidth
  }
  return style
}

function headerCellClasses(col: TableColumn) {
  return [
    'q-table__header-cell-wrapper',
    col.align ? `is-${col.align}` : '',
    col.sortable ? 'is-sortable' : '',
  ]
}

function cellClasses(col: TableColumn) {
  return ['q-table__cell', col.align ? `is-${col.align}` : '']
}
</script>

<style lang="scss">
@use './table.scss';
</style>
