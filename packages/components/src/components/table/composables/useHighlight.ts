import { ref, watch, type Ref } from 'vue'
import type { TableProps } from '../index'

export function useHighlight(
  props: TableProps,
  emit: (e: 'current-change', payload: { currentRow: any; oldCurrentRow: any }) => void,
) {
  const currentRowKey = ref<string | number | null>(props.currentRowKey ?? null)

  watch(() => props.currentRowKey, (key) => {
    currentRowKey.value = key ?? null
  })

  function setCurrentRow(row: any) {
    const key = row[props.rowKey ?? 'id']
    if (key === undefined) return
    const old = currentRowKey.value
    currentRowKey.value = key
    emit('current-change', { currentRow: row, oldCurrentRow: old })
  }

  function isCurrentRow(row: Record<string, any>): boolean {
    if (!props.highlightCurrentRow) return false
    if (currentRowKey.value == null) return false
    return row[props.rowKey ?? 'id'] === currentRowKey.value
  }

  function clearCurrentRow() {
    currentRowKey.value = null
  }

  return {
    currentRowKey: currentRowKey as Ref<string | number | null>,
    setCurrentRow,
    isCurrentRow,
    clearCurrentRow,
  }
}
