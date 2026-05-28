<template>
  <thead v-if="showHeader" class="q-table__header">
    <tr
      v-for="(row, rowIndex) in headerRows"
      :key="rowIndex"
      :class="headerRowClass(rowIndex)"
      :style="headerRowStyle(rowIndex)"
    >
      <!-- Selection header checkbox -->
      <th
        v-if="selectionColumn && rowIndex === 0"
        class="q-table__header-cell-wrapper q-table__cell--selection"
        :rowspan="headerRows.length"
      >
        <label class="q-table__checkbox-wrapper">
          <input
            type="checkbox"
            :checked="isAllSelected"
            :indeterminate="isIndeterminate"
            aria-label="Select all rows"
            @change="$emit('toggle-all-selection')"
          />
          <span class="q-table__checkbox-indicator" />
        </label>
      </th>

      <th
        v-for="(cell, cellIndex) in row"
        :key="cell.column.columnKey ?? cell.column.key"
        :colspan="cell.colspan"
        :rowspan="cell.rowspan"
        :class="headerCellClass(cell, cellIndex)"
        :style="headerCellStyles(cell, cellIndex)"
        @click="onHeaderClick(cell.column, $event)"
        @contextmenu.prevent="onHeaderContextmenu(cell.column, $event)"
      >
        <div class="q-table__header-cell-inner">
          <span :class="cell.column.labelClassName">
            <slot
              :name="`header-${cell.column.key}`"
              :column="cell.column"
              :index="cellIndex"
            >
              <template v-if="cell.column.renderHeader">
                <component :is="cell.column.renderHeader({ column: cell.column, $index: cellIndex })" />
              </template>
              <template v-else>{{ cell.column.label }}</template>
            </slot>
          </span>

          <!-- Sort icons -->
          <button
            v-if="showSort(cell)"
            type="button"
            class="q-table__sort"
            :aria-label="`Sort by ${cell.column.label}`"
            :aria-sort="sortAriaState(cell)"
            @click.stop="onSortClick(cell.column)"
          >
            <span
              class="q-table__sort-asc"
              :class="{ 'is-active': isSortActive(cell, 'asc') }"
            >&#9650;</span>
            <span
              class="q-table__sort-desc"
              :class="{ 'is-active': isSortActive(cell, 'desc') }"
            >&#9660;</span>
          </button>

          <!-- Filter trigger and dropdown -->
          <span
            v-if="cell.column.filters && cell.column.filters.length > 0"
            class="q-table__filter-wrapper"
          >
            <button
              type="button"
              class="q-table__filter-trigger"
              :class="{ 'is-active': isFiltered(cell.column) }"
              :aria-label="`Filter ${cell.column.label}`"
              @click.stop="toggleFilterDropdown(cell.column)"
            >
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/>
              </svg>
            </button>
            <div
              v-if="activeFilterKey === (cell.column.columnKey ?? cell.column.key)"
              class="q-table__filter-dropdown"
              :class="[
                cell.column.filterPlacement ? `is-placement-${cell.column.filterPlacement}` : '',
                cell.column.filterClassName ?? '',
              ]"
              @click.stop
            >
              <label
                v-for="f in cell.column.filters"
                :key="f.value"
                class="q-table__filter-option"
              >
                <input
                  type="checkbox"
                  :checked="getFilterValues(cell.column).includes(f.value)"
                  @change="onFilterOptionChange(cell.column, f.value, $event)"
                />
                <span>{{ f.text }}</span>
              </label>
            </div>
          </span>

          <!-- Resize handle -->
          <div
            v-if="cell.column.resizable && cell.isLeaf"
            class="q-table__resize-handle"
            :class="{ 'is-resizing': isResizing && resizingColumnKey === (cell.column.columnKey ?? cell.column.key) }"
            @mousedown.stop="onResizeStart($event, cell.column)"
          />
        </div>
      </th>
    </tr>
  </thead>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import type { TableColumn, HeaderRowCell, SortOrder } from './index'
import type { FixedOffset } from './composables/useFixed'

defineOptions({ name: 'QTableHeader' })

const props = withDefaults(defineProps<{
  headerRows: HeaderRowCell[][]
  showHeader?: boolean
  sortColumnKey?: string | null
  sortOrder?: SortOrder
  isResizing?: boolean
  resizingColumnKey?: string | null
  columnWidths?: Record<string, number>
  fixedOffsets?: Map<string, FixedOffset>
  selectionColumn?: TableColumn
  isAllSelected?: boolean
  isIndeterminate?: boolean
  headerRowClassName?: string | ((data: { rowIndex: number }) => string)
  headerRowStyle?: Record<string, any> | ((data: { rowIndex: number }) => Record<string, any>)
  headerCellClassName?: string | ((data: { column: TableColumn; columnIndex: number }) => string)
  headerCellStyle?: Record<string, any> | ((data: { column: TableColumn; columnIndex: number }) => Record<string, any>)
  isFilteredFn?: (col: TableColumn) => boolean
  getFilterValuesFn?: (col: TableColumn) => any[]
}>(), {
  showHeader: true,
})

const emit = defineEmits<{
  (e: 'sort-click', column: TableColumn): void
  (e: 'header-click', column: TableColumn, event: MouseEvent): void
  (e: 'header-contextmenu', column: TableColumn, event: MouseEvent): void
  (e: 'resize-start', event: MouseEvent, column: TableColumn): void
  (e: 'filter-click', column: TableColumn, event: MouseEvent): void
  (e: 'filter-change', column: TableColumn, values: any[]): void
  (e: 'toggle-all-selection'): void
}>()

const activeFilterKey = ref<string | null>(null)

function showSort(cell: HeaderRowCell): boolean {
  return cell.isLeaf && (cell.column.sortable === true || cell.column.sortable === 'custom')
}

function isSortActive(cell: HeaderRowCell, order: string): boolean {
  const key = cell.column.columnKey ?? cell.column.key
  return props.sortColumnKey === key && props.sortOrder === order
}

function getFilterValues(col: TableColumn): any[] {
  return props.getFilterValuesFn?.(col) ?? []
}

function toggleFilterDropdown(col: TableColumn) {
  const key = col.columnKey ?? col.key
  activeFilterKey.value = activeFilterKey.value === key ? null : key
}

function onFilterOptionChange(col: TableColumn, value: any, event: Event) {
  const current = [...getFilterValues(col)]
  const checked = (event.target as HTMLInputElement).checked
  if (col.filterMultiple === false) {
    emit('filter-change', col, checked ? [value] : [])
    activeFilterKey.value = null
    return
  }
  const newValues = checked
    ? [...current, value]
    : current.filter(v => v !== value)
  emit('filter-change', col, newValues)
}

function onSortClick(col: TableColumn) {
  emit('sort-click', col)
}

function onHeaderClick(col: TableColumn, event: MouseEvent) {
  emit('header-click', col, event)
}

function onHeaderContextmenu(col: TableColumn, event: MouseEvent) {
  emit('header-contextmenu', col, event)
}

function onResizeStart(event: MouseEvent, col: TableColumn) {
  emit('resize-start', event, col)
}

function sortAriaState(cell: HeaderRowCell): 'ascending' | 'descending' | 'none' | undefined {
  if (!isSortActive(cell, 'asc') && !isSortActive(cell, 'desc')) return 'none'
  if (isSortActive(cell, 'asc')) return 'ascending'
  if (isSortActive(cell, 'desc')) return 'descending'
}

function isFiltered(col: TableColumn): boolean {
  return props.isFilteredFn?.(col) ?? false
}

// Close dropdown on outside click
function onDocClick(e: MouseEvent) {
  if (activeFilterKey.value) {
    activeFilterKey.value = null
  }
}
onMounted(() => document.addEventListener('click', onDocClick))
onUnmounted(() => document.removeEventListener('click', onDocClick))

function headerRowClass(rowIndex: number): string {
  const cls = props.headerRowClassName
  if (typeof cls === 'function') return cls({ rowIndex })
  return cls ?? ''
}

function headerRowStyle(rowIndex: number): Record<string, any> | undefined {
  const sty = props.headerRowStyle
  if (typeof sty === 'function') return sty({ rowIndex })
  return sty
}

function headerCellClass(cell: HeaderRowCell, columnIndex: number): any[] {
  const col = cell.column
  const classes: any[] = ['q-table__header-cell-wrapper']
  if (col.headerAlign || col.align) classes.push(`is-${col.headerAlign || col.align}`)
  if (cell.isLeaf && col.sortable) classes.push('is-sortable')
  if (col.labelClassName) classes.push(col.labelClassName)

  if (cell.isLeaf) {
    const key = col.columnKey ?? col.key
    const offset = props.fixedOffsets?.get(key)
    if (offset) {
      classes.push(offset.left !== undefined ? 'is-fixed-left' : 'is-fixed-right')
    }
  }

  const customCls = props.headerCellClassName
  if (typeof customCls === 'function') {
    classes.push(customCls({ column: col, columnIndex }))
  } else if (customCls) {
    classes.push(customCls)
  }

  return classes
}

function headerCellStyles(cell: HeaderRowCell, columnIndex: number): Record<string, any> {
  const col = cell.column
  const styles: Record<string, any> = {}

  const key = col.columnKey ?? col.key
  const w = props.columnWidths?.[key] ?? col.width
  if (w) styles.width = typeof w === 'number' ? `${w}px` : w
  if (col.minWidth) styles.minWidth = typeof col.minWidth === 'number' ? `${col.minWidth}px` : col.minWidth

  if (cell.isLeaf) {
    const offset = props.fixedOffsets?.get(key)
    if (offset) {
      styles.position = 'sticky'
      styles.zIndex = offset.zIndex
      if (offset.left !== undefined) styles.left = offset.left
      if (offset.right !== undefined) styles.right = offset.right
    }
  }

  const custom = props.headerCellStyle
  if (typeof custom === 'function') {
    Object.assign(styles, custom({ column: col, columnIndex }))
  } else if (custom) {
    Object.assign(styles, custom)
  }

  return styles
}
</script>
