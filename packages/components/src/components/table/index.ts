import type { Component, VNode } from 'vue'
import Table from './Table.vue'

export type ColumnAlign = 'left' | 'center' | 'right'

export interface TableColumn {
  key: string
  label: string
  width?: string | number
  minWidth?: string | number
  align?: ColumnAlign
  fixed?: 'left' | 'right'
  sortable?: boolean
  formatter?: (row: any, column: TableColumn, value: any, index: number) => string | VNode
}

export interface TableProps {
  data: Record<string, any>[]
  columns: TableColumn[]
  stripe?: boolean
  border?: boolean
  loading?: boolean
  emptyText?: string
  maxHeight?: string | number
  rowKey?: string
}

export interface TableEmits {
  (e: 'sort-change', payload: { column: TableColumn; order: 'asc' | 'desc' | null }): void
}

export { Table }
export default Table
