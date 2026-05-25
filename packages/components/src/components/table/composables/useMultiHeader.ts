import { computed, type ComputedRef } from 'vue'
import type { TableColumn, HeaderRowCell } from '../index'

export function useMultiHeader(columns: ComputedRef<TableColumn[]>) {
  // Compute multi-level header rows
  const headerRows = computed<HeaderRowCell[][]>(() => {
    const cols = columns.value
    if (!cols.some(c => c.children && c.children.length > 0)) {
      // Single-level: one row of leaf cells
      return [cols.map((c, i) => ({
        column: c,
        colspan: 1,
        rowspan: 1,
        isLeaf: true,
        colIndex: i,
      }))]
    }

    // Multi-level: build grid
    const maxDepth = getMaxDepth(cols)
    const rows: HeaderRowCell[][] = Array.from({ length: maxDepth }, () => [])

    function process(columns: TableColumn[], depth: number, startColIndex: number): { count: number } {
      let colIndex = startColIndex
      for (const col of columns) {
        if (col.children && col.children.length > 0) {
          const childLeafCount = countLeaves(col)
          const childDepth = getMaxDepth(col.children)
          rows[depth].push({
            column: col,
            colspan: childLeafCount,
            rowspan: 1,
            isLeaf: false,
            colIndex,
          })
          process(col.children, depth + 1, colIndex)
          colIndex += childLeafCount
        } else {
          const rowspan = maxDepth - depth
          rows[depth].push({
            column: col,
            colspan: 1,
            rowspan,
            isLeaf: true,
            colIndex,
          })
          colIndex++
        }
      }
      return { count: colIndex - startColIndex }
    }

    process(cols, 0, 0)
    return rows
  })

  function countLeaves(col: TableColumn): number {
    if (!col.children || col.children.length === 0) return 1
    return col.children.reduce((sum, c) => sum + countLeaves(c), 0)
  }

  function getMaxDepth(columns: TableColumn[]): number {
    return columns.reduce((max, col) => {
      if (col.children && col.children.length > 0) {
        return Math.max(max, 1 + getMaxDepth(col.children))
      }
      return Math.max(max, 1)
    }, 0)
  }

  return { headerRows }
}
