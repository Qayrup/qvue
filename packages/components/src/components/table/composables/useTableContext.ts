import type { InjectionKey, Ref, ComputedRef } from 'vue'
import { inject } from 'vue'
import type { TableColumn, TableSize, SortOrder, FlatRow, TooltipOptions } from '../index'
import type { FixedOffset } from './useFixed'
import type { HeaderRowCell } from '../index'

export interface TableContext {
  // Config
  size: Ref<TableSize>
  border: Ref<boolean>
  stripe: Ref<boolean>
  rowKey: Ref<string>
  indent: Ref<number>
  fit: Ref<boolean>
  showHeader: Ref<boolean>
  showSummary: Ref<boolean>
  sumText: Ref<string>
  emptyText: Ref<string>
  flexible: Ref<boolean>
  tableLayout: Ref<'fixed' | 'auto'>
  scrollbarAlwaysOn: Ref<boolean>
  nativeScrollbar: Ref<boolean>
  tooltipEffect: Ref<'dark' | 'light'>
  tooltipOptions: Ref<TooltipOptions | undefined>
  highlightCurrentRow: Ref<boolean>
  scrollbarTabindex: Ref<string | number>

  // Computed state
  sortColumnKey: Ref<string | null>
  sortOrder: Ref<SortOrder>
  columnWidths: Record<string, number>
  fixedOffsets: ComputedRef<Map<string, FixedOffset>>
  selectionColumn: ComputedRef<TableColumn | undefined>
  isAllSelected: ComputedRef<boolean>
  isIndeterminate: ComputedRef<boolean>
  currentRowKey: Ref<string | number | null>
  headerRows: ComputedRef<HeaderRowCell[][]>
  isResizing: Ref<boolean>
  resizingColumnKey: Ref<string | null>

  // Filter state
  isFilterActive: (col: TableColumn) => boolean
  getColumnFilterValues: (col: TableColumn) => any[]

  // Callbacks
  isRowSelected: (row: any) => boolean
  isRowSelectable: (row: any, index: number) => boolean
  isRowExpanded: (row: any) => boolean
  isRowLoading: (row: any) => boolean
  isCurrentRow: (row: any) => boolean
  getSpan: (rowIndex: number, colIndex: number) => [number, number] | null
  isCellSkipped: (rowIndex: number, colIndex: number) => boolean
  rowExpandable?: (row: any, index: number) => boolean

  // Event dispatchers
  onSortClick: (col: TableColumn) => void
  onResizeStart: (event: MouseEvent, col: TableColumn) => void
  onFilterChange: (col: TableColumn, values: any[]) => void
  onToggleRowSelection: (row: any) => void
  onToggleRowExpansion: (row: any) => void
  onSetCurrentRow: (row: any) => void
}

export const TABLE_KEY: InjectionKey<TableContext> = Symbol('q-table')

export function useTableContext(): TableContext {
  const ctx = inject(TABLE_KEY, null)
  if (!ctx) {
    throw new Error('<q-table-body> / <q-table-header> must be used inside <q-table>')
  }
  return ctx
}
