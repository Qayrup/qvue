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
        :selection-column="selectionColumn"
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
import { ref, computed, useSlots, provide, toRef } from 'vue'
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
import { TABLE_KEY } from './composables/useTableContext'
import type { TableContext } from './composables/useTableContext'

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

const headerSlotNames = computed(() =>
  Object.keys(slots).filter(name => name.startsWith('header-'))
)

// --- Composables with direct typed callbacks ---
const sortState = useSort(props, (payload) => emit('sort-change', payload))
const filterState = useFilter(props, (payload) => emit('filter-change', payload))
const expandState = useExpand(props, (row, expanded) => emit('expand-change', { row, expanded }))
const highlightState = useHighlight(props, (currentRow, oldCurrentRow) => emit('current-change', { currentRow, oldCurrentRow }))
const resizeState = useResize(props, (column, newWidth, oldWidth) => emit('header-dragend', { column, newWidth, oldWidth }))

const tableData = useTableData(
  props,
  sortState.sortColumnKey,
  sortState.sortOrder,
  filterState.filterValues,
  expandState.expandedRowKeys,
  expandState.lazyChildrenCache,
  expandState.preservedRowKeys,
)

const selectionState = useSelection(
  props,
  (selection, row) => emit('select', { selection, row }),
  (selection) => emit('selection-change', { selection }),
  tableData.displayData,
)

const spanState = useSpan(props, tableData.displayData, tableData.flatColumns)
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

// === Provide context for child components ===
const ctx: TableContext = {
  size: toRef(props, 'size') as any,
  border: toRef(props, 'border') as any,
  stripe: toRef(props, 'stripe') as any,
  rowKey: toRef(props, 'rowKey') as any,
  indent: toRef(props, 'indent') as any,
  fit: toRef(props, 'fit') as any,
  showHeader: toRef(props, 'showHeader') as any,
  showSummary: toRef(props, 'showSummary') as any,
  sumText: toRef(props, 'sumText') as any,
  emptyText: toRef(props, 'emptyText') as any,
  flexible: toRef(props, 'flexible') as any,
  tableLayout: toRef(props, 'tableLayout') as any,
  scrollbarAlwaysOn: toRef(props, 'scrollbarAlwaysOn') as any,
  nativeScrollbar: toRef(props, 'nativeScrollbar') as any,
  tooltipEffect: toRef(props, 'tooltipEffect') as any,
  tooltipOptions: toRef(props, 'tooltipOptions') as any,
  highlightCurrentRow: toRef(props, 'highlightCurrentRow') as any,
  scrollbarTabindex: toRef(props, 'scrollbarTabindex') as any,

  sortColumnKey: sortState.sortColumnKey,
  sortOrder: sortState.sortOrder,
  columnWidths: resizeState.columnWidths,
  fixedOffsets,
  selectionColumn,
  isAllSelected: selectionState.isAllSelected,
  isIndeterminate: selectionState.isIndeterminate,
  currentRowKey: highlightState.currentRowKey,
  headerRows,
  isResizing: resizeState.isResizing,
  resizingColumnKey: resizeState.resizingColumnKey,

  isFilterActive: filterState.isFilterActive,
  getColumnFilterValues: filterState.getColumnFilterValues,

  isRowSelected: selectionState.isRowSelected,
  isRowSelectable: selectionState.isRowSelectable,
  isRowExpanded: expandState.isExpanded,
  isRowLoading: expandState.isRowLoading,
  isCurrentRow: highlightState.isCurrentRow,
  getSpan: spanState.getSpan,
  isCellSkipped: spanState.isSkipped,
  rowExpandable: props.rowExpandable,

  onSortClick,
  onResizeStart,
  onFilterChange,
  onToggleRowSelection,
  onToggleRowExpansion,
  onSetCurrentRow,
}
provide(TABLE_KEY, ctx)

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
