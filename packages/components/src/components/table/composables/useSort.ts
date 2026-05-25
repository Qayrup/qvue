import { ref, watch, type Ref } from 'vue'
import type { TableColumn, TableProps, SortOrder, SortChangePayload } from '../index'

export interface SortState {
  sortColumnKey: string | null
  sortOrder: SortOrder
}

export function useSort(
  props: TableProps,
  emit: (e: 'sort-change', payload: SortChangePayload) => void,
) {
  const sortColumnKey = ref<string | null>(null)
  const sortOrder = ref<SortOrder>(null)

  // Initialize default sort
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

    emit('sort-change', { column: col, prop: key, order: sortOrder.value })
  }

  function clearSort() {
    sortColumnKey.value = null
    sortOrder.value = null
  }

  function sort(prop: string, order: 'asc' | 'desc') {
    sortColumnKey.value = prop
    sortOrder.value = order
  }

  function getSortMethod(col: TableColumn): ((a: any, b: any) => number) | null {
    if (col.sortMethod) return col.sortMethod

    return (a: any, b: any) => {
      const key = col.sortBy ? col.sortBy : col.key
      let va: any, vb: any

      if (typeof key === 'function') {
        va = key(a)
        vb = key(b)
      } else if (Array.isArray(key)) {
        va = key.map(k => a[k])
        vb = key.map(k => b[k])
      } else {
        va = a[key]
        vb = b[key]
      }

      if (va === vb) return 0
      if (va == null) return -1
      if (vb == null) return 1

      if (typeof va === 'number' && typeof vb === 'number') {
        return va - vb
      }
      return String(va).localeCompare(String(vb))
    }
  }

  return {
    sortColumnKey: sortColumnKey as Ref<string | null>,
    sortOrder: sortOrder as Ref<SortOrder>,
    toggleSort,
    clearSort,
    sort,
    getSortMethod,
  }
}
