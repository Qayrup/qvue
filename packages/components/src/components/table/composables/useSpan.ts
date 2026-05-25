import { computed, type ComputedRef, type Ref } from 'vue'
import type { TableProps, FlatRow, TableColumn } from '../index'

export function useSpan(
  props: TableProps,
  displayData: ComputedRef<FlatRow[]>,
  columns: ComputedRef<TableColumn[]>,
) {
  // Pre-compute span grid: key = "rowIndex,colIndex" -> [rowspan, colspan]
  const spanGrid = computed<Map<string, [number, number]>>(() => {
    const grid = new Map<string, [number, number]>()
    const skipped = new Set<string>()

    if (!props.spanMethod) return grid

    const cols = columns.value
    const data = displayData.value

    for (let ri = 0; ri < data.length; ri++) {
      for (let ci = 0; ci < cols.length; ci++) {
        const cellKey = `${ri},${ci}`
        if (skipped.has(cellKey)) continue

        const result = props.spanMethod({
          row: data[ri],
          column: cols[ci],
          rowIndex: ri,
          columnIndex: ci,
        })

        if (result) {
          const [rspan, cspan] = result
          grid.set(cellKey, [rspan, cspan])
          // Mark consumed cells as skipped
          for (let r = ri; r < ri + rspan; r++) {
            for (let c = ci; c < ci + cspan; c++) {
              if (r !== ri || c !== ci) {
                skipped.add(`${r},${c}`)
              }
            }
          }
        }
      }
    }

    return grid
  })

  function getSpan(rowIndex: number, colIndex: number): [number, number] | null {
    return spanGrid.value.get(`${rowIndex},${colIndex}`) ?? null
  }

  function isSkipped(rowIndex: number, colIndex: number): boolean {
    if (!props.spanMethod) return false
    // Check if this cell is covered by any span
    const grid = spanGrid.value
    for (const [key, span] of grid) {
      const [ri, ci] = key.split(',').map(Number)
      const [rspan, cspan] = span
      if (ri === rowIndex && ci === colIndex) return false // initiating cell
      if (
        rowIndex >= ri && rowIndex < ri + rspan &&
        colIndex >= ci && colIndex < ci + cspan
      ) {
        return true
      }
    }
    return false
  }

  return { spanGrid, getSpan, isSkipped }
}
