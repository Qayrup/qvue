<template>
  <tbody class="q-table__body">
    <!-- Empty state -->
    <tr v-if="displayData.length === 0">
      <td :colspan="totalColumns" class="q-table__empty">
        <slot name="empty">{{ emptyText }}</slot>
      </td>
    </tr>

    <!-- Data rows -->
    <template v-for="(row, rowIndex) in displayData" :key="row._meta?._rowKey ?? row[rowKey] ?? rowIndex">
      <tr
        :class="rowClasses(row, rowIndex)"
        :style="rowStyles(row, rowIndex)"
        @click="onRowClick(row, $event)"
        @dblclick="onRowDblclick(row, $event)"
        @contextmenu.prevent="onRowContextmenu(row, $event)"
      >
        <!-- Selection checkbox -->
        <td
          v-if="selectionColumn"
          class="q-table__cell q-table__cell--selection"
          :style="selectionCellStyle(row)"
        >
          <label class="q-table__checkbox-wrapper">
            <input
              type="checkbox"
              :checked="isSelected(row)"
              :disabled="!isSelectable(row, rowIndex)"
              @change="onToggleSelection(row)"
            />
            <span class="q-table__checkbox-indicator" />
          </label>
        </td>

        <!-- Expand icon -->
        <td
          v-if="hasExpandColumn"
          class="q-table__cell q-table__cell--expand"
          :style="expandCellStyle(row)"
        >
          <span
            v-if="row._meta?._hasChildren"
            class="q-table__expand-icon"
            :class="{ 'is-expanded': row._meta?._expanded }"
            @click.stop="onToggleExpand(row)"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M8 5l8 7-8 7V5z"/>
            </svg>
          </span>
          <span v-else class="q-table__expand-placeholder" />
        </td>

        <!-- Index column -->
        <td
          v-if="indexColumn"
          class="q-table__cell q-table__cell--index"
        >
          {{ renderIndex(rowIndex) }}
        </td>

        <!-- Data cells -->
        <td
          v-for="(col, colIndex) in visibleColumns"
          :key="col.columnKey ?? col.key"
          :class="cellClasses(row, col, rowIndex, colIndex)"
          :style="cellStyles(row, col, rowIndex, colIndex)"
          :rowspan="getRowSpan(rowIndex, colIndex)"
          :colspan="getColSpan(rowIndex, colIndex)"
          @mouseenter="onCellMouseEnter(row, col, $event)"
          @mouseleave="onCellMouseLeave(row, col, $event)"
          @click="onCellClick(row, col, $event)"
          @dblclick="onCellDblclick(row, col, $event)"
          @contextmenu.prevent="onCellContextmenu(row, col, $event)"
        >
          <!-- Skip if covered by span-method -->
          <template v-if="!cellSkipped(rowIndex, colIndex)">
            <QTableTooltip
              v-if="col.showOverflowTooltip"
              :effect="tooltipEffect"
              :content="String(getCellValue(row, col))"
            >
              <slot
                :name="col.key"
                :row="row"
                :column="col"
                :index="rowIndex"
              >
                {{ renderCell(row, col, rowIndex) }}
              </slot>
            </QTableTooltip>
            <slot
              v-else
              :name="col.key"
              :row="row"
              :column="col"
              :index="rowIndex"
            >
              {{ renderCell(row, col, rowIndex) }}
            </slot>
          </template>
        </td>
      </tr>

      <!-- Summary row -->
      <tr v-if="showSummary && rowIndex === displayData.length - 1" class="q-table__summary-row">
        <td
          v-for="(col, ci) in visibleColumns"
          :key="col.columnKey ?? col.key"
          :colspan="summaryColspan(col)"
          class="q-table__cell q-table__summary-cell"
        >
          {{ summaryValues[ci] }}
        </td>
      </tr>
    </template>

    <!-- Append slot -->
    <tr v-if="$slots.append">
      <td :colspan="totalColumns">
        <slot name="append" />
      </td>
    </tr>
  </tbody>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { TableColumn, FlatRow, SortOrder } from './index'
import type { FixedOffset } from './composables/useFixed'
import QTableTooltip from './TableTooltip.vue'

defineOptions({ name: 'QTableBody' })

const props = withDefaults(defineProps<{
  displayData: FlatRow[]
  visibleColumns: TableColumn[]
  selectionColumn?: TableColumn
  hasExpandColumn?: boolean
  indexColumn?: TableColumn
  showSummary?: boolean
  sumText?: string
  emptyText?: string
  rowKey?: string
  size?: string
  tooltipEffect?: 'dark' | 'light'
  highlightCurrentRow?: boolean
  currentRowKey?: string | number | null
  columnWidths?: Record<string, number>
  fixedOffsets?: Map<string, FixedOffset>
  isRowSelected?: (row: any) => boolean
  isRowSelectable?: (row: any, index: number) => boolean
  isRowExpanded?: (row: any) => boolean
  isCurrentRow?: (row: any) => boolean
  getSpan?: (rowIndex: number, colIndex: number) => [number, number] | null
  isCellSkipped?: (rowIndex: number, colIndex: number) => boolean
  summaryMethod?: (params: { columns: TableColumn[]; data: any[] }) => (string | any)[]
  rowClassName?: string | ((data: { row: any; rowIndex: number }) => string)
  rowStyle?: Record<string, any> | ((data: { row: any; rowIndex: number }) => Record<string, any>)
  cellClassName?: string | ((data: { row: any; column: TableColumn; rowIndex: number; columnIndex: number }) => string)
  cellStyle?: Record<string, any> | ((data: { row: any; column: TableColumn; rowIndex: number; columnIndex: number }) => Record<string, any>)
}>(), {
  emptyText: '暂无数据',
  rowKey: 'id',
  tooltipEffect: 'dark',
})

const emit = defineEmits<{
  (e: 'cell-mouse-enter', payload: any): void
  (e: 'cell-mouse-leave', payload: any): void
  (e: 'cell-click', payload: any): void
  (e: 'cell-dblclick', payload: any): void
  (e: 'cell-contextmenu', payload: any): void
  (e: 'row-click', payload: any): void
  (e: 'row-dblclick', payload: any): void
  (e: 'row-contextmenu', payload: any): void
  (e: 'toggle-row-selection', row: any): void
  (e: 'toggle-row-expansion', row: any): void
  (e: 'set-current-row', row: any): void
}>()

const totalColumns = computed(() => {
  let n = props.visibleColumns.length
  if (props.selectionColumn) n++
  if (props.hasExpandColumn) n++
  if (props.indexColumn) n++
  return n
})

const summaryValues = computed(() => {
  if (props.summaryMethod) {
    return props.summaryMethod({ columns: props.visibleColumns, data: props.displayData })
  }
  // Default summary: sum for numbers, empty for others
  return props.visibleColumns.map((col, ci) => {
    if (ci === 0 && props.sumText) return props.sumText
    const vals = props.displayData.map(row => row[col.key])
    if (vals.every(v => v == null || typeof v === 'number')) {
      return vals.reduce((sum: number, v: any) => sum + (Number(v) || 0), 0)
    }
    return ''
  })
})

function getCellValue(row: Record<string, any>, col: TableColumn): any {
  return row[col.key]
}

function renderCell(row: Record<string, any>, col: TableColumn, index: number): string {
  const value = row[col.key]
  if (col.formatter) {
    const result = col.formatter(row, col, value, index)
    return typeof result === 'string' ? result : ''
  }
  return value ?? ''
}

function renderIndex(rowIndex: number): number | string {
  const col = props.indexColumn
  if (!col) return rowIndex + 1
  if (typeof col.index === 'function') return col.index(rowIndex)
  return (col.index ?? 0) + rowIndex + 1
}

function isSelected(row: any): boolean {
  return props.isRowSelected?.(row) ?? false
}

function isSelectable(row: any, index: number): boolean {
  return props.isRowSelectable?.(row, index) ?? true
}

function cellSkipped(rowIndex: number, colIndex: number): boolean {
  return props.isCellSkipped?.(rowIndex, colIndex) ?? false
}

function getRowSpan(rowIndex: number, colIndex: number): number | undefined {
  const span = props.getSpan?.(rowIndex, colIndex)
  return span?.[0] ?? undefined
}

function getColSpan(rowIndex: number, colIndex: number): number | undefined {
  const span = props.getSpan?.(rowIndex, colIndex)
  return span?.[1] ?? undefined
}

function summaryColspan(col: TableColumn): number | undefined {
  // If this is the first column and sumText is set, it may span across label area
  return undefined
}

// --- Classes and styles ---

function rowClasses(row: any, rowIndex: number): any[] {
  const classes: any[] = ['q-table__row']
  if (props.isCurrentRow?.(row)) classes.push('is-current')
  if (row._meta?._expanded) classes.push('is-expanded')
  const custom = props.rowClassName
  if (typeof custom === 'function') classes.push(custom({ row, rowIndex }))
  else if (custom) classes.push(custom)
  return classes
}

function rowStyles(row: any, rowIndex: number): Record<string, any> | undefined {
  const sty = props.rowStyle
  if (typeof sty === 'function') return sty({ row, rowIndex })
  return sty
}

function cellClasses(row: any, col: TableColumn, rowIndex: number, colIndex: number): any[] {
  const classes: any[] = ['q-table__cell']
  if (col.align) classes.push(`is-${col.align}`)

  // Fixed column classes
  const key = col.columnKey ?? col.key
  const offset = props.fixedOffsets?.get(key)
  if (offset) {
    classes.push(offset.left !== undefined ? 'is-fixed-left' : 'is-fixed-right')
    if (offset.isLastLeft) classes.push('is-last-fixed-left')
    if (offset.isFirstRight) classes.push('is-first-fixed-right')
  }

  const custom = props.cellClassName
  if (typeof custom === 'function') {
    classes.push(custom({ row, column: col, rowIndex, columnIndex: colIndex }))
  } else if (custom) {
    classes.push(custom)
  }
  return classes
}

function cellStyles(row: any, col: TableColumn, rowIndex: number, colIndex: number): Record<string, any> {
  const styles: Record<string, any> = {}

  // Width
  const key = col.columnKey ?? col.key
  const w = props.columnWidths?.[key] ?? col.width
  if (w) styles.width = typeof w === 'number' ? `${w}px` : w
  if (col.minWidth) styles.minWidth = typeof col.minWidth === 'number' ? `${col.minWidth}px` : col.minWidth

  // Fixed positioning
  const offset = props.fixedOffsets?.get(key)
  if (offset) {
    styles.position = 'sticky'
    styles.zIndex = offset.zIndex
    if (offset.left !== undefined) styles.left = offset.left
    if (offset.right !== undefined) styles.right = offset.right
  }

  // Tree indentation on first non-special column
  const isFirstCol = colIndex === 0 && !props.selectionColumn && !props.hasExpandColumn && !props.indexColumn
  const meta = row._meta
  if (isFirstCol && meta && meta._level > 0) {
    styles.paddingLeft = `${meta._level * 24 + 12}px`
  }

  const custom = props.cellStyle
  if (typeof custom === 'function') {
    Object.assign(styles, custom({ row, column: col, rowIndex, columnIndex: colIndex }))
  } else if (custom) {
    Object.assign(styles, custom)
  }

  return styles
}

function selectionCellStyle(row: any): Record<string, any> {
  const styles: Record<string, any> = {}
  const meta = row._meta
  if (meta && meta._level > 0) {
    styles.paddingLeft = `${meta._level * 24 + 12}px`
  }
  return styles
}

function expandCellStyle(row: any): Record<string, any> {
  const styles: Record<string, any> = {}
  const meta = row._meta
  if (meta && meta._level > 0) {
    styles.paddingLeft = `${meta._level * 24 + 12}px`
  }
  return styles
}

// --- Event handlers ---

function onCellMouseEnter(row: any, col: TableColumn, event: MouseEvent) {
  emit('cell-mouse-enter', { row, column: col, cell: event.currentTarget as HTMLElement, event })
}

function onCellMouseLeave(row: any, col: TableColumn, event: MouseEvent) {
  emit('cell-mouse-leave', { row, column: col, cell: event.currentTarget as HTMLElement, event })
}

function onCellClick(row: any, col: TableColumn, event: MouseEvent) {
  emit('cell-click', { row, column: col, cell: event.currentTarget as HTMLElement, event })
  if (props.highlightCurrentRow) {
    emit('set-current-row', row)
  }
}

function onCellDblclick(row: any, col: TableColumn, event: MouseEvent) {
  emit('cell-dblclick', { row, column: col, cell: event.currentTarget as HTMLElement, event })
}

function onCellContextmenu(row: any, col: TableColumn, event: MouseEvent) {
  emit('cell-contextmenu', { row, column: col, cell: event.currentTarget as HTMLElement, event })
}

function onRowClick(row: any, event: MouseEvent) {
  const col = props.visibleColumns[0]
  emit('row-click', { row, column: col, event })
}

function onRowDblclick(row: any, event: MouseEvent) {
  const col = props.visibleColumns[0]
  emit('row-dblclick', { row, column: col, event })
}

function onRowContextmenu(row: any, event: MouseEvent) {
  const col = props.visibleColumns[0]
  emit('row-contextmenu', { row, column: col, event })
}

function onToggleSelection(row: any) {
  emit('toggle-row-selection', row)
}

function onToggleExpand(row: any) {
  emit('toggle-row-expansion', row)
}
</script>
