import { ref, watch } from 'vue'
import type { TableColumn, TableProps, FilterChangePayload } from '../index'

export interface FilterState {
  filterValues: Map<string, any[]>
}

export function useFilter(
  props: TableProps,
  onFilterChange: (payload: FilterChangePayload) => void,
) {
  const filterValues = ref<Map<string, any[]>>(new Map())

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

  // Watch only column identity and filter-related properties instead of deep-watching all columns
  const columnKeys = () => props.columns.map(c => (c.columnKey ?? c.key) + '|' + (c.filteredValue?.join(',') ?? ''))
  watch(columnKeys, initFilters)

  function getColumnFilterValues(col: TableColumn): any[] {
    return filterValues.value.get(col.columnKey ?? col.key) ?? []
  }

  function setColumnFilterValues(col: TableColumn, values: any[]) {
    const key = col.columnKey ?? col.key
    const newMap = new Map(filterValues.value)
    newMap.set(key, values)
    filterValues.value = newMap
    onFilterChange({ column: col, values })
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

  return {
    filterValues,
    getColumnFilterValues,
    setColumnFilterValues,
    clearFilter,
    isFilterActive,
  }
}
