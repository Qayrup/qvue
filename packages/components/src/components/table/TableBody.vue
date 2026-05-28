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
          :style="treeIndentStyle(row)"
        >
          <label class="q-table__checkbox-wrapper">
            <input
              type="checkbox"
              :checked="isSelected(row)"
              :disabled="!isSelectable(row, rowIndex)"
              :aria-label="`Select row ${rowIndex + 1}`"
              @change="onToggleSelection(row)"
            />
            <span class="q-table__checkbox-indicator" />
          </label>
        </td>

        <!-- Expand icon -->
        <td
          v-if="hasExpandColumn"
          class="q-table__cell q-table__cell--expand"
          :style="treeIndentStyle(row)"
        >
          <!-- Loading spinner for lazy nodes -->
          <span
            v-if="isLoadingRow(row)"
            class="q-table__expand-loading"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" class="q-table__loading-spin">
              <path d="M12 4V2A10 10 0 0 0 2 12h2a8 8 0 0 1 8-8z"/>
            </svg>
          </span>
          <!-- Expand icon for expandable nodes -->
          <button
            v-else-if="showExpandIcon(row, rowIndex)"
            type="button"
            class="q-table__expand-icon"
            :class="{ 'is-expanded': row._meta?._expanded }"
            :aria-expanded="row._meta?._expanded ? 'true' : 'false'"
            :aria-label="row._meta?._expanded ? 'Collapse row' : 'Expand row'"
            @click.stop="onToggleExpand(row)"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M8 5l8 7-8 7V5z"/>
            </svg>
          </button>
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
              :effect="getTooltipEffect(col)"
              :content="tooltipContent(row, col, rowIndex)"
              :options="getTooltipOptions(col)"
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

    </template>

    <!-- Summary row -->
    <tr v-if="showSummary && displayData.length > 0" class="q-table__summary-row">
      <td
        v-for="(col, ci) in visibleColumns"
        :key="col.columnKey ?? col.key"
        class="q-table__cell q-table__summary-cell"
      >
        {{ summaryValues[ci] }}
      </td>
    </tr>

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
import type { TableColumn, FlatRow } from './index'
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
  indent?: number
  tooltipEffect?: 'dark' | 'light'
  tooltipOptions?: import('./index').TooltipOptions
  highlightCurrentRow?: boolean
  currentRowKey?: string | number | null
  columnWidths?: Record<string, number>
  fixedOffsets?: Map<string, FixedOffset>
  isRowSelected?: (row: any) => boolean
  isRowSelectable?: (row: any, index: number) => boolean
  isRowExpanded?: (row: any) => boolean
  isRowLoading?: (row: any) => boolean
  isCurrentRow?: (row: any) => boolean
  rowExpandable?: (row: any, index: number) => boolean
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
    let sum = 0
    for (const row of props.displayData) {
      const v = row[col.key]
      if (v == null) continue
      if (typeof v !== 'number') return ''
      sum += v
    }
    return sum
  })
})

function renderCell(row: Record<string, any>, col: TableColumn, index: number): string {
  const value = row[col.key]
  if (col.formatter) {
    const result = col.formatter(row, col, value, index)
    return typeof result === 'string' ? result : ''
  }
  return value ?? ''
}

function tooltipContent(row: Record<string, any>, col: TableColumn, index: number): string {
  const sot = col.showOverflowTooltip
  if (typeof sot === 'object' && sot.content !== undefined) {
    return sot.content
  }
  if (col.tooltipFormatter) {
    return col.tooltipFormatter(row, col, row[col.key], index)
  }
  return String(row[col.key] ?? '')
}

function getTooltipEffect(col: TableColumn): 'dark' | 'light' {
  const sot = col.showOverflowTooltip
  if (typeof sot === 'object' && sot.effect) return sot.effect
  return props.tooltipEffect ?? 'dark'
}

function getTooltipOptions(col: TableColumn): import('./index').TooltipOptions | undefined {
  const sot = col.showOverflowTooltip
  const base = props.tooltipOptions ? { ...props.tooltipOptions } : {}
  if (typeof sot === 'object') {
    return {
      placement: sot.placement ?? base.placement,
      offset: sot.offset ?? base.offset,
      popperClass: sot.popperClass ?? base.popperClass,
      disabled: sot.disabled ?? base.disabled,
    }
  }
  return base
}

function showExpandIcon(row: any, rowIndex: number): boolean {
  const meta = row._meta
  if (!meta?._hasChildren) return false
  if (props.rowExpandable) {
    return props.rowExpandable(row, rowIndex)
  }
  return true
}

function isLoadingRow(row: any): boolean {
  return props.isRowLoading?.(row) ?? false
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

// --- Classes and styles ---

function rowClasses(row: any, rowIndex: number): any[] {
  const classes: any[] = ['q-table__row']
  if (props.isCurrentRow?.(row)) classes.push('is-current')
  if (row._meta?._expanded) classes.push('is-expanded')
  if (row._meta?._preserved) classes.push('is-preserved-collapsed')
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
    const indent = props.indent ?? 24
    styles.paddingLeft = `${meta._level * indent + 12}px`
  }

  const custom = props.cellStyle
  if (typeof custom === 'function') {
    Object.assign(styles, custom({ row, column: col, rowIndex, columnIndex: colIndex }))
  } else if (custom) {
    Object.assign(styles, custom)
  }

  return styles
}

function treeIndentStyle(row: any): Record<string, any> {
  const styles: Record<string, any> = {}
  const meta = row._meta
  if (meta && meta._level > 0) {
    const indent = props.indent ?? 24
    styles.paddingLeft = `${meta._level * indent + 12}px`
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
