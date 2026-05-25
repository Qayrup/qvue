import { computed, type ComputedRef } from 'vue'
import type { TableColumn } from '../index'

export interface FixedOffset {
  position: 'sticky'
  left?: string
  right?: string
  zIndex: number
  isLastLeft?: boolean
  isFirstRight?: boolean
}

export function useFixed(
  columns: ComputedRef<TableColumn[]>,
  columnWidths: Record<string, number>,
) {
  const fixedOffsets = computed<Map<string, FixedOffset>>(() => {
    const visibleCols = columns.value.filter(c => !c.type || c.type === 'default')
    const map = new Map<string, FixedOffset>()

    // Left-fixed columns: compute cumulative left offset
    let leftOffset = 0
    const leftFixedCols = visibleCols.filter(c => isLeftFixed(c))
    for (let i = 0; i < leftFixedCols.length; i++) {
      const col = leftFixedCols[i]
      const key = col.columnKey ?? col.key
      const w = getEffectiveWidth(col, columnWidths)
      map.set(key, {
        position: 'sticky',
        left: `${leftOffset}px`,
        zIndex: 2,
        isLastLeft: i === leftFixedCols.length - 1,
      })
      leftOffset += w
    }

    // Right-fixed columns: compute cumulative right offset
    let rightOffset = 0
    const rightFixedCols = visibleCols.filter(c => isRightFixed(c))
    for (let i = rightFixedCols.length - 1; i >= 0; i--) {
      const col = rightFixedCols[i]
      const key = col.columnKey ?? col.key
      const w = getEffectiveWidth(col, columnWidths)
      map.set(key, {
        position: 'sticky',
        right: `${rightOffset}px`,
        zIndex: 2,
        isFirstRight: i === rightFixedCols.length - 1,
      })
      rightOffset += w
    }

    return map
  })

  return { fixedOffsets }
}

function isLeftFixed(col: TableColumn): boolean {
  return col.fixed === true || col.fixed === 'left'
}

function isRightFixed(col: TableColumn): boolean {
  return col.fixed === 'right'
}

function getEffectiveWidth(col: TableColumn, columnWidths: Record<string, number>): number {
  const key = col.columnKey ?? col.key
  if (columnWidths[key] !== undefined) return columnWidths[key]
  if (col.width !== undefined) {
    return typeof col.width === 'number' ? col.width : parseFloat(col.width) || 100
  }
  return 150 // default column width for offset calculation
}
