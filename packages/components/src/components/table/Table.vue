<template>
  <div
    ref="wrapperRef"
    class="q-table-wrapper"
    :class="{
      'is-resizing': resizeState.isResizing.value,
      'q-table-wrapper--scrollbar-always': scrollbarAlwaysOn,
      'q-table-wrapper--native-scrollbar': nativeScrollbar,
    }"
    :tabindex="scrollbarTabindex"
    :style="wrapperStyle"
    @scroll="onScroll"
  >
    <div v-if="$slots.header" class="q-table__header-slot">
      <slot name="header" />
    </div>

    <div v-if="loading" class="q-table__loading">
      <div class="q-table__loading-spinner" />
    </div>

    <table
      :class="tableClasses"
      :style="{ tableLayout: flexible ? 'auto' : tableLayout }"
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
      >
        <template v-for="name in headerSlotNames" :key="name" #[name]="slotProps">
          <slot :name="name" v-bind="slotProps" />
        </template>
      </TableHeader>

      <TableBody
        :display-data="tableData.displayData.value"
        :visible-columns="tableData.visibleColumns.value"
        :selection-column="selectionColumn"
        :has-expand-column="hasExpandColumn"
        :index-column="indexColumn"
        :show-summary="showSummary"
        :sum-text="sumText"
        :empty-text="emptyText"
        :row-key="rowKey"
        :size="size"
        :indent="indent"
        :tooltip-effect="tooltipEffect"
        :tooltip-options="tooltipOptions"
        :highlight-current-row="highlightCurrentRow"
        :current-row-key="highlightState.currentRowKey.value"
        :column-widths="resizeState.columnWidths"
        :fixed-offsets="fixedOffsets"
        :is-row-selected="selectionState.isRowSelected"
        :is-row-selectable="selectionState.isRowSelectable"
        :is-row-expanded="expandState.isExpanded"
        :is-row-loading="expandState.isRowLoading"
        :is-current-row="highlightState.isCurrentRow"
        :row-expandable="rowExpandable"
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
        <template v-for="col in tableData.flatColumns.value" :key="col.key" #[col.key]="slotProps">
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

    <div v-if="$slots.footer" class="q-table__footer-slot">
      <slot name="footer" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, useSlots } from 'vue'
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
  indent: 24,
  flexible: false,
  nativeScrollbar: false,
})

const emit = defineEmits<TableEmits>()
const slots = useSlots()

const wrapperRef = ref<HTMLElement | null>(null)

// Header slot names for forwarding to TableHeader
const headerSlotNames = computed(() =>
  Object.keys(slots).filter(name => name.startsWith('header-'))
)

// Centralized composable emit bridge
type ComposableEmit = (event: string, payload: unknown) => void
const composableEmit: ComposableEmit = (event, payload) => {
  ;(emit as (event: string, ...args: unknown[]) => void)(event, payload)
}

// --- Composables ---
const sortState = useSort(props, composableEmit)
const filterState = useFilter(props, composableEmit)
const expandState = useExpand(props, composableEmit)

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
  expandState.lazyChildrenCache,
  expandState.preservedRowKeys,
)

const resizeState = useResize(props, composableEmit)
const selectionState = useSelection(props, composableEmit, tableData.displayData)
const spanState = useSpan(props, tableData.displayData, tableData.flatColumns)
const highlightState = useHighlight(props, composableEmit)
const multiHeader = useMultiHeader(computed(() => props.columns))
const layout = useLayout(wrapperRef)

const fixedState = useFixed(tableData.flatColumns, resizeState.columnWidths)
const fixedOffsets = fixedState.fixedOffsets

// --- Column helpers ---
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

// Scroll event with RAF throttle
let scrollRaf: number | null = null
function onScroll() {
  if (scrollRaf !== null) return
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = null
    const el = wrapperRef.value
    if (el) {
      emit('scroll', { scrollTop: el.scrollTop, scrollLeft: el.scrollLeft })
    }
  })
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
  getSelectionRows: selectionState.getSelectedRows,
  updateKeyChildren: expandState.updateKeyChildren,
})
</script>

<style lang="scss">
@use './table.scss';
</style>
