import { ref } from 'vue'
import type { TableColumn, TableProps, SortOrder, SortChangePayload } from '../index'

export interface SortState {
  sortColumnKey: string | null
  sortOrder: SortOrder
}

export function useSort(
  props: TableProps,
  onSortChange: (payload: SortChangePayload) => void,
) {
  const sortColumnKey = ref<string | null>(null)
  const sortOrder = ref<SortOrder>(null)

  if (props.defaultSort) {
    sortColumnKey.value = props.defaultSort.prop
    sortOrder.value = props.defaultSort.order
  }

  function getSortOrders(col: TableColumn): SortOrder[] {
    return col.sortOrders ?? ['asc', 'desc', null]
  }

  function toggleSort(col: TableColumn) {
    const key = col.columnKey ?? col.key
    const orders = getSortOrders(col)

    if (sortColumnKey.value !== key) {
      sortColumnKey.value = key
      sortOrder.value = orders[0] ?? 'asc'
    } else {
      const currentIdx = orders.indexOf(sortOrder.value)
      const nextIdx = (currentIdx + 1) % orders.length
      const next = orders[nextIdx]
      sortColumnKey.value = next ? key : null
      sortOrder.value = next ?? null
    }

    onSortChange({ column: col, prop: key, order: sortOrder.value })
  }

  function clearSort() {
    sortColumnKey.value = null
    sortOrder.value = null
  }

  function sort(prop: string, order: 'asc' | 'desc') {
    sortColumnKey.value = prop
    sortOrder.value = order
  }

  return {
    sortColumnKey,
    sortOrder,
    toggleSort,
    clearSort,
    sort,
  }
}
