<template>
  <tbody class="q-table__body">
    <!-- Empty state -->
    <tr v-if="displayData.length === 0">
      <td :colspan="totalColumns" class="q-table__empty">
        <slot name="empty">{{ ctx.emptyText.value }}</slot>
      </td>
    </tr>

    <!-- Data rows -->
    <template v-for="(row, rowIndex) in displayData" :key="row._meta?._rowKey ?? row[ctx.rowKey.value] ?? rowIndex">
      <tr
        :class="rowClasses(row, rowIndex)"
        :style="rowStyles(row, rowIndex)"
        @click="onRowClick(row, $event)"
        @dblclick="onRowDblclick(row, $event)"
        @contextmenu.prevent="onRowContextmenu(row, $event)"
      >
        <!-- Selection checkbox -->
        <td
          v-if="ctx.selectionColumn.value"
          class="q-table__cell q-table__cell--selection"
          :style="treeIndentStyle(row)"
        >
          <label class="q-table__checkbox-wrapper">
            <input
              type="checkbox"
              :checked="ctx.isRowSelected(row)"
              :disabled="!ctx.isRowSelectable(row, rowIndex)"
              :aria-label="`Select row ${rowIndex + 1}`"
              @change="$emit('toggle-row-selection', row)"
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
          <span
            v-if="ctx.isRowLoading(row)"
            class="q-table__expand-loading"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" class="q-table__loading-spin">
              <path d="M12 4V2A10 10 0 0 0 2 12h2a8 8 0 0 1 8-8z"/>
            </svg>
          </span>
          <button
            v-else-if="showExpandIcon(row, rowIndex)"
            type="button"
            class="q-table__expand-icon"
            :class="{ 'is-expanded': row._meta?._expanded }"
            :aria-expanded="row._meta?._expanded ? 'true' : 'false'"
            :aria-label="row._meta?._expanded ? 'Collapse row' : 'Expand row'"
            @click.stop="$emit('toggle-row-expansion', row)"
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
          :rowspan="ctx.getSpan(rowIndex, colIndex)?.[0]"
          :colspan="ctx.getSpan(rowIndex, colIndex)?.[1]"
          @mouseenter="onCellMouseEnter(row, col, $event)"
          @mouseleave="onCellMouseLeave(row, col, $event)"
          @click="onCellClick(row, col, $event)"
          @dblclick="onCellDblclick(row, col, $event)"
          @contextmenu.prevent="onCellContextmenu(row, col, $event)"
        >
          <template v-if="!ctx.isCellSkipped(rowIndex, colIndex)">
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
    <tr v-if="ctx.showSummary.value && displayData.length > 0" class="q-table__summary-row">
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
import type { TableColumn, FlatRow, TooltipOptions } from './index'
import { useTableContext } from './composables/useTableContext'
import QTableTooltip from './TableTooltip.vue'

defineOptions({ name: 'QTableBody' })

const props = withDefaults(defineProps<{
  displayData: FlatRow[]
  visibleColumns: TableColumn[]
  hasExpandColumn?: boolean
  indexColumn?: TableColumn
  summaryMethod?: (params: { columns: TableColumn[]; data: any[] }) => (string | any)[]
  rowClassName?: string | ((data: { row: any; rowIndex: number }) => string)
  rowStyle?: Record<string, any> | ((data: { row: any; rowIndex: number }) => Record<string, any>)
  cellClassName?: string | ((data: { row: any; column: TableColumn; rowIndex: number; columnIndex: number }) => string)
  cellStyle?: Record<string, any> | ((data: { row: any; column: TableColumn; rowIndex: number; columnIndex: number }) => Record<string, any>)
}>(), {})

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

const ctx = useTableContext()

const totalColumns = computed(() => {
  let n = props.visibleColumns.length
  if (ctx.selectionColumn.value) n++
  if (props.hasExpandColumn) n++
  if (props.indexColumn) n++
  return n
})

const summaryValues = computed(() => {
  if (props.summaryMethod) {
    return props.summaryMethod({ columns: props.visibleColumns, data: props.displayData })
  }
  return props.visibleColumns.map((col, ci) => {
    if (ci === 0 && ctx.sumText.value) return ctx.sumText.value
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
  return ctx.tooltipEffect.value
}

function getTooltipOptions(col: TableColumn): TooltipOptions | undefined {
  const sot = col.showOverflowTooltip
  const base = ctx.tooltipOptions.value ? { ...ctx.tooltipOptions.value } : {}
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
  if (ctx.rowExpandable) {
    return ctx.rowExpandable(row, rowIndex)
  }
  return true
}

function renderIndex(rowIndex: number): number | string {
  const col = props.indexColumn
  if (!col) return rowIndex + 1
  if (typeof col.index === 'function') return col.index(rowIndex)
  return (col.index ?? 0) + rowIndex + 1
}

function cellSkipped(rowIndex: number, colIndex: number): boolean {
  return ctx.isCellSkipped(rowIndex, colIndex)
}

// --- Classes and styles ---

function rowClasses(row: any, rowIndex: number): any[] {
  const classes: any[] = ['q-table__row']
  if (ctx.isCurrentRow(row)) classes.push('is-current')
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

  const key = col.columnKey ?? col.key
  const offset = ctx.fixedOffsets.value.get(key)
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

  const key = col.columnKey ?? col.key
  const w = ctx.columnWidths[key] ?? col.width
  if (w) styles.width = typeof w === 'number' ? `${w}px` : w
  if (col.minWidth) styles.minWidth = typeof col.minWidth === 'number' ? `${col.minWidth}px` : col.minWidth

  const offset = ctx.fixedOffsets.value.get(key)
  if (offset) {
    styles.position = 'sticky'
    styles.zIndex = offset.zIndex
    if (offset.left !== undefined) styles.left = offset.left
    if (offset.right !== undefined) styles.right = offset.right
  }

  const isFirstCol = colIndex === 0 && !ctx.selectionColumn.value && !props.hasExpandColumn && !props.indexColumn
  const meta = row._meta
  if (isFirstCol && meta && meta._level > 0) {
    const indent = ctx.indent.value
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
    const indent = ctx.indent.value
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
  if (ctx.highlightCurrentRow.value) {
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
</script>
