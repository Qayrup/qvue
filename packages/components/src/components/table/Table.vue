<template>
  <div
    ref="wrapperRef"
    class="q-table-wrapper"
    :class="{
      'is-resizing': resizeState.isResizing.value,
      'q-table-wrapper--scrollbar-always': scrollbarAlwaysOn,
    }"
    :style="wrapperStyle"
  >
    <div v-if="loading" class="q-table__loading">
      <div class="q-table__loading-spinner" />
    </div>

    <table
      :class="tableClasses"
      :style="{ tableLayout: tableLayout }"
    >
      <TableHeader
        :header-rows="headerRows"
        :show-header="showHeader"
        :sort-column-key="sortState.sortColumnKey.value"
        :sort-order="sortState.sortOrder.value"
        :column-widths="resizeState.columnWidths"
        :fixed-offsets="fixedOffsets"
        :is-resizing="resizeState.isResizing.value"
        :resizing-column-key="resizeState.resizingColumnKey.value"
        :selection-column="selectionColumn"
        :is-all-selected="selectionState.isAllSelected.value"
        :is-indeterminate="selectionState.isIndeterminate.value"
        :header-row-class-name="headerRowClassName"
        :header-row-style="headerRowStyle"
        :header-cell-class-name="headerCellClassName"
        :header-cell-style="headerCellStyle"
        :is-filtered-fn="filterState.isFilterActive"
        :get-filter-values-fn="filterState.getColumnFilterValues"
        @sort-click="onSortClick"
        @header-click="(col, ev) => emit('header-click', { column: col, event: ev })"
        @header-contextmenu="(col, ev) => emit('header-contextmenu', { column: col, event: ev })"
        @resize-start="onResizeStart"
        @filter-change="onFilterChange"
        @toggle-all-selection="selectionState.toggleAllSelection"
      />

      <TableBody
        :display-data="tableData.displayData.value"
        :visible-columns="tableData.flatColumns.value"
        :selection-column="selectionColumn"
        :has-expand-column="hasExpandColumn"
        :index-column="indexColumn"
        :show-summary="showSummary"
        :sum-text="sumText"
        :empty-text="emptyText"
        :row-key="rowKey"
        :size="size"
        :tooltip-effect="tooltipEffect"
        :highlight-current-row="highlightCurrentRow"
        :current-row-key="highlightState.currentRowKey.value"
        :column-widths="resizeState.columnWidths"
        :fixed-offsets="fixedOffsets"
        :is-row-selected="selectionState.isRowSelected"
        :is-row-selectable="selectionState.isRowSelectable"
        :is-row-expanded="expandState.isExpanded"
        :is-current-row="highlightState.isCurrentRow"
        :get-span="spanState.getSpan"
        :is-cell-skipped="spanState.isSkipped"
        :summary-method="summaryMethod"
        :row-class-name="rowClassName"
        :row-style="rowStyle"
        :cell-class-name="cellClassName"
        :cell-style="cellStyle"
        @cell-mouse-enter="(p) => emit('cell-mouse-enter', p)"
        @cell-mouse-leave="(p) => emit('cell-mouse-leave', p)"
        @cell-click="(p) => emit('cell-click', p)"
        @cell-dblclick="(p) => emit('cell-dblclick', p)"
        @cell-contextmenu="(p) => emit('cell-contextmenu', p)"
        @row-click="(p) => emit('row-click', p)"
        @row-dblclick="(p) => emit('row-dblclick', p)"
        @row-contextmenu="(p) => emit('row-contextmenu', p)"
        @toggle-row-selection="onToggleRowSelection"
        @toggle-row-expansion="onToggleRowExpansion"
        @set-current-row="onSetCurrentRow"
      >
        <template v-for="col in leafColumns" :key="col.key" #[col.key]="slotProps">
          <slot :name="col.key" v-bind="slotProps" />
        </template>
        <template #append>
          <slot name="append" />
        </template>
        <template #empty>
          <slot name="empty" />
        </template>
      </TableBody>
    </table>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import type { TableProps, TableEmits, TableColumn, TableInstance } from './index'
import TableHeader from './TableHeader.vue'
import TableBody from './TableBody.vue'
import { useSort } from './composables/useSort'
import { useFilter } from './composables/useFilter'
import { useExpand } from './composables/useExpand'
import { useTableData } from './composables/useTableData'
import { useResize } from './composables/useResize'
import { useFixed } from './composables/useFixed'
import { useSelection } from './composables/useSelection'
import { useSpan } from './composables/useSpan'
import { useHighlight } from './composables/useHighlight'
import { useMultiHeader } from './composables/useMultiHeader'
import { useLayout } from './composables/useLayout'

defineOptions({ name: 'QTable' })

const props = withDefaults(defineProps<TableProps>(), {
  stripe: false,
  border: false,
  loading: false,
  emptyText: '暂无数据',
  rowKey: 'id',
  fit: true,
  showHeader: true,
  size: 'default',
  tableLayout: 'fixed',
  tooltipEffect: 'dark',
  highlightCurrentRow: false,
  reserveSelection: false,
  scrollbarAlwaysOn: false,
  showSummary: false,
  sumText: '合计',
})

const emit = defineEmits<TableEmits>()

const wrapperRef = ref<HTMLElement | null>(null)

// --- Composables ---
const sortState = useSort(props, (e, p) => (emit as any)(e, p))
const filterState = useFilter(props, (e, p) => (emit as any)(e, p))
const expandState = useExpand(props, (e, p) => (emit as any)(e, p))

const sortStateRef = computed(() => ({
  sortColumnKey: sortState.sortColumnKey.value,
  sortOrder: sortState.sortOrder.value,
}))

const filterStateRef = computed(() => ({
  filterValues: filterState.filterValues.value,
}))

const tableData = useTableData(
  props,
  sortStateRef,
  filterStateRef,
  expandState.expandedRowKeys,
)

const resizeState = useResize(props, (e, p) => (emit as any)(e, p))
const selectionState = useSelection(props, (e, p) => (emit as any)(e, p), tableData.displayData)
const spanState = useSpan(props, tableData.displayData, tableData.flatColumns)
const highlightState = useHighlight(props, (e, p) => (emit as any)(e, p))
const multiHeader = useMultiHeader(computed(() => props.columns))
const layout = useLayout(wrapperRef)

const fixedState = useFixed(tableData.flatColumns, resizeState.columnWidths)
const fixedOffsets = fixedState.fixedOffsets

// --- Column helpers ---
const leafColumns = computed<TableColumn[]>(() => {
  const out: TableColumn[] = []
  function walk(cols: TableColumn[]) {
    for (const col of cols) {
      if (col.children && col.children.length > 0) walk(col.children)
      else out.push(col)
    }
  }
  walk(props.columns)
  return out
})

const selectionColumn = computed(() =>
  props.columns.find(c => c.type === 'selection')
)

const hasExpandColumn = computed(() =>
  props.columns.some(c => c.type === 'expand')
)

const indexColumn = computed(() =>
  props.columns.find(c => c.type === 'index')
)

const headerRows = multiHeader.headerRows

// --- Styles ---
const wrapperStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.height !== undefined) {
    style.height = typeof props.height === 'number' ? `${props.height}px` : props.height
  } else if (props.maxHeight !== undefined) {
    style.maxHeight = typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight
  }
  return style
})

const tableClasses = computed(() => [
  'q-table',
  `q-table--${props.size}`,
  {
    'q-table--stripe': props.stripe,
    'q-table--border': props.border,
    'q-table--fit': props.fit,
  },
])

// --- Event handlers ---
function onSortClick(col: TableColumn) {
  if (col.sortable === 'custom') {
    emit('sort-change', { column: col, prop: col.columnKey ?? col.key, order: sortState.sortOrder.value })
    return
  }
  sortState.toggleSort(col)
}

function onResizeStart(event: MouseEvent, col: TableColumn) {
  resizeState.handleResizeStart(event, col)
}

function onFilterChange(col: TableColumn, values: any[]) {
  filterState.setColumnFilterValues(col, values)
}

function onToggleRowSelection(row: any) {
  selectionState.toggleRowSelection(row)
}

function onToggleRowExpansion(row: any) {
  expandState.toggleRowExpansion(row)
}

function onSetCurrentRow(row: any) {
  highlightState.setCurrentRow(row)
}

// --- Expose ---
defineExpose<TableInstance>({
  clearSelection: selectionState.clearSelection,
  toggleRowSelection: selectionState.toggleRowSelection,
  toggleAllSelection: selectionState.toggleAllSelection,
  toggleRowExpansion: expandState.toggleRowExpansion,
  setCurrentRow: highlightState.setCurrentRow,
  clearSort: sortState.clearSort,
  clearFilter: filterState.clearFilter,
  doLayout: layout.doLayout,
  sort: sortState.sort,
  scrollTo: layout.scrollTo,
  setScrollTop: layout.setScrollTop,
  setScrollLeft: layout.setScrollLeft,
})
</script>

<style lang="scss">
@use './table.scss';
</style>
