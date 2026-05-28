import type { VNode } from 'vue'
import Table from './Table.vue'

// === Enums / Unions ===
export type ColumnType = '' | 'default' | 'selection' | 'index' | 'expand'
export type ColumnAlign = 'left' | 'center' | 'right'
export type TableSize = 'large' | 'default' | 'small'
export type SortOrder = 'asc' | 'desc' | null
export type FixedDirection = 'left' | 'right'

// === Filter ===
export interface FilterOption {
  text: string
  value: any
}

// === Tooltip options ===
export interface TooltipOptions {
  placement?: string
  offset?: number
  popperClass?: string
  popperStyle?: Record<string, string>
  showAfter?: number
  hideAfter?: number
  disabled?: boolean
}

// === Header row (computed from multi-level columns) ===
export interface HeaderRowCell {
  column: TableColumn
  colspan: number
  rowspan: number
  isLeaf: boolean
  colIndex: number
}

// === Table Column ===
export interface TableColumn {
  // Identity
  key: string
  label: string
  columnKey?: string

  // Sizing
  width?: string | number
  minWidth?: string | number

  // Alignment
  align?: ColumnAlign
  headerAlign?: ColumnAlign

  // Position
  fixed?: FixedDirection | boolean

  // Type system
  type?: ColumnType
  index?: number | ((index: number) => number | string)

  // Sort
  sortable?: boolean | 'custom'
  sortMethod?: (a: any, b: any) => number
  sortBy?: string | ((row: any) => any) | string[]
  sortOrders?: SortOrder[]

  // Filter
  filters?: FilterOption[]
  filterMethod?: (value: any, row: any, column: TableColumn) => boolean
  filterMultiple?: boolean
  filteredValue?: any[]

  // Display
  resizable?: boolean
  showOverflowTooltip?: boolean | {
    effect?: 'dark' | 'light'
    placement?: string
    offset?: number
    popperClass?: string
    disabled?: boolean
    content?: string
  }
  className?: string
  labelClassName?: string

  // Render
  formatter?: (row: any, column: TableColumn, cellValue: any, index: number) => string | VNode
  renderHeader?: (data: { column: TableColumn; $index: number }) => VNode | string

  // Tooltip
  tooltipFormatter?: (row: any, column: TableColumn, cellValue: any, index: number) => string

  // Selection (column-level)
  selectable?: (row: any, index: number) => boolean

  // Filter UI
  filterPlacement?: 'top' | 'bottom'
  filterClassName?: string

  // Multi-level header
  children?: TableColumn[]
}

// === Props ===
export interface TableProps {
  // Data
  data: Record<string, any>[]
  columns: TableColumn[]

  // Appearance
  stripe?: boolean
  border?: boolean
  size?: TableSize
  fit?: boolean
  showHeader?: boolean
  tableLayout?: 'fixed' | 'auto'
  flexible?: boolean

  // Dimensions
  height?: string | number
  maxHeight?: string | number
  scrollbarAlwaysOn?: boolean
  nativeScrollbar?: boolean
  scrollbarTabindex?: string | number

  // State
  loading?: boolean
  emptyText?: string

  // Keys
  rowKey?: string

  // Highlight
  highlightCurrentRow?: boolean
  currentRowKey?: string | number

  // Sort
  defaultSort?: { prop: string; order: 'asc' | 'desc' }

  // Tooltip
  tooltipEffect?: 'dark' | 'light'
  tooltipOptions?: TooltipOptions

  // Summary
  showSummary?: boolean
  sumText?: string
  summaryMethod?: (params: { columns: TableColumn[]; data: any[] }) => (string | VNode)[]

  // Span
  spanMethod?: (data: {
    row: any
    column: TableColumn
    rowIndex: number
    columnIndex: number
  }) => [number, number] | void

  // Tree
  treeProps?: { children?: string; hasChildren?: string; lazy?: boolean; load?: (row: any, resolve: (children: any[]) => void) => void }
  indent?: number
  defaultExpandAll?: boolean
  expandRowKeys?: (string | number)[]
  rowExpandable?: (row: any, index: number) => boolean
  preserveExpandedContent?: boolean

  // Selection
  reserveSelection?: boolean

  // Row styling callbacks
  rowClassName?: string | ((data: { row: any; rowIndex: number }) => string)
  rowStyle?: Record<string, any> | ((data: { row: any; rowIndex: number }) => Record<string, any>)
  cellClassName?: string | ((data: { row: any; column: TableColumn; rowIndex: number; columnIndex: number }) => string)
  cellStyle?: Record<string, any> | ((data: { row: any; column: TableColumn; rowIndex: number; columnIndex: number }) => Record<string, any>)
  headerRowClassName?: string | ((data: { rowIndex: number }) => string)
  headerRowStyle?: Record<string, any> | ((data: { rowIndex: number }) => Record<string, any>)
  headerCellClassName?: string | ((data: { column: TableColumn; columnIndex: number }) => string)
  headerCellStyle?: Record<string, any> | ((data: { column: TableColumn; columnIndex: number }) => Record<string, any>)
}

// === Internal row metadata (attached during pipeline processing) ===
export interface RowMeta {
  _rowKey: string | number
  _level: number
  _parentKey: string | number | null
  _hasChildren: boolean
  _expanded: boolean
  _preserved?: boolean
}

export interface FlatRow extends Record<string, any> {
  _meta?: RowMeta
}

// === Events ===
export interface SortChangePayload {
  column: TableColumn
  prop: string
  order: SortOrder
}

export interface FilterChangePayload {
  column: TableColumn
  values: any[]
}

export interface CellEventPayload {
  row: any
  column: TableColumn
  cell: HTMLElement
  event: MouseEvent
}

export interface RowEventPayload {
  row: any
  column: TableColumn
  event: MouseEvent
}

export interface TableEmits {
  (e: 'sort-change', payload: SortChangePayload): void
  (e: 'select', payload: { selection: any[]; row: any }): void
  (e: 'select-all', payload: { selection: any[] }): void
  (e: 'selection-change', payload: { selection: any[] }): void
  (e: 'cell-mouse-enter', payload: CellEventPayload): void
  (e: 'cell-mouse-leave', payload: CellEventPayload): void
  (e: 'cell-click', payload: CellEventPayload): void
  (e: 'cell-dblclick', payload: CellEventPayload): void
  (e: 'cell-contextmenu', payload: CellEventPayload): void
  (e: 'row-click', payload: RowEventPayload): void
  (e: 'row-dblclick', payload: RowEventPayload): void
  (e: 'row-contextmenu', payload: RowEventPayload): void
  (e: 'header-click', payload: { column: TableColumn; event: MouseEvent }): void
  (e: 'header-contextmenu', payload: { column: TableColumn; event: MouseEvent }): void
  (e: 'header-dragend', payload: { column: TableColumn; newWidth: number; oldWidth: number }): void
  (e: 'filter-change', payload: FilterChangePayload): void
  (e: 'current-change', payload: { currentRow: any; oldCurrentRow: any }): void
  (e: 'expand-change', payload: { row: any; expanded: boolean }): void
  (e: 'scroll', payload: { scrollTop: number; scrollLeft: number }): void
}

// === Instance Methods ===
export interface TableInstance {
  clearSelection: () => void
  toggleRowSelection: (row: any, selected?: boolean) => void
  toggleAllSelection: () => void
  toggleRowExpansion: (row: any, expanded?: boolean) => void
  setCurrentRow: (row: any) => void
  clearSort: () => void
  clearFilter: (columnKey?: string) => void
  doLayout: () => void
  sort: (prop: string, order: 'asc' | 'desc') => void
  scrollTo: (options: { top?: number; left?: number }) => void
  setScrollTop: (top: number) => void
  setScrollLeft: (left: number) => void
  getSelectionRows: () => any[]
  updateKeyChildren: (key: string | number, data: any[]) => void
}

export { Table }
export default Table
