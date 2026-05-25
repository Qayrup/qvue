import { ref, watch, type Ref } from 'vue'
import type { TableColumn, TableProps, FilterChangePayload } from '../index'

export interface FilterState {
  filterValues: Map<string, any[]>
}

export function useFilter(
  props: TableProps,
  emit: (e: 'filter-change', payload: FilterChangePayload) => void,
) {
  const filterValues = ref<Map<string, any[]>>(new Map())

  // Initialize from column filteredValue props
  function initFilters() {
    const map = new Map<string, any[]>()
    for (const col of props.columns) {
      const key = col.columnKey ?? col.key
      if (col.filteredValue) {
        map.set(key, col.filteredValue)
      }
      if (col.filters && col.filteredValue === undefined) {
        map.set(key, [])
      }
    }
    filterValues.value = map
  }

  initFilters()
  watch(() => props.columns, initFilters)

  function getColumnFilterValues(col: TableColumn): any[] {
    return filterValues.value.get(col.columnKey ?? col.key) ?? []
  }

  function setColumnFilterValues(col: TableColumn, values: any[]) {
    const key = col.columnKey ?? col.key
    const newMap = new Map(filterValues.value)
    newMap.set(key, values)
    filterValues.value = newMap
    emit('filter-change', { column: col, values })
  }

  function clearFilter(columnKey?: string) {
    const newMap = new Map(filterValues.value)
    if (columnKey) {
      newMap.set(columnKey, [])
    } else {
      newMap.clear()
    }
    filterValues.value = newMap
  }

  function isFilterActive(col: TableColumn): boolean {
    const vals = filterValues.value.get(col.columnKey ?? col.key)
    return vals !== undefined && vals.length > 0
  }

  function applyFilter(data: Record<string, any>[]): Record<string, any>[] {
    const cols = props.columns.filter(c => c.filters && c.filters.length > 0)
    if (cols.length === 0) return data

    return data.filter(row => {
      return cols.every(col => {
        const key = col.columnKey ?? col.key
        const vals = filterValues.value.get(key)
        if (!vals || vals.length === 0) return true

        const method = col.filterMethod ?? ((value: any, _row: any, _col: TableColumn) => {
          if (Array.isArray(value)) {
            return value.some((v: any) => vals.includes(v))
          }
          return vals.includes(value)
        })

        return method(row[key], row, col)
      })
    })
  }

  return {
    filterValues,
    getColumnFilterValues,
    setColumnFilterValues,
    clearFilter,
    isFilterActive,
    applyFilter,
  }
}
