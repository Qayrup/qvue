import { computed, type ComputedRef, type Ref } from 'vue'
import type { TableProps, FlatRow, TableColumn } from '../index'

export function useSpan(
  props: TableProps,
  displayData: ComputedRef<FlatRow[]>,
  columns: ComputedRef<TableColumn[]>,
) {
  // Pre-compute span grid + skipped set: key = "rowIndex,colIndex"
  const spanResult = computed(() => {
    const grid = new Map<string, [number, number]>()
    const skipped = new Set<string>()

    if (!props.spanMethod) return { grid, skipped }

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

    return { grid, skipped }
  })

  function getSpan(rowIndex: number, colIndex: number): [number, number] | null {
    return spanResult.value.grid.get(`${rowIndex},${colIndex}`) ?? null
  }

  function isSkipped(rowIndex: number, colIndex: number): boolean {
    if (!props.spanMethod) return false
    return spanResult.value.skipped.has(`${rowIndex},${colIndex}`)
  }

  return { getSpan, isSkipped }
}
