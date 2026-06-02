import { ref, watch, computed, type ComputedRef } from 'vue'
import type { TableProps, FlatRow } from '../index'

export function useSelection(
  props: TableProps,
  onSelect: (selection: any[], row: any) => void,
  onSelectionChange: (selection: any[]) => void,
  displayData: ComputedRef<FlatRow[]>,
) {
  const selectedRowKeys = ref<Set<string | number>>(new Set())

  watch(() => props.data, () => {
    if (!props.reserveSelection) {
      selectedRowKeys.value = new Set()
    }
  })

  const onSelectAll = () => {
    // handled internally
  }

  const selectionColumn = computed(() =>
    props.columns.find(c => c.type === 'selection'),
  )

  const selectableRows = computed<FlatRow[]>(() => {
    if (!selectionColumn.value?.selectable) return displayData.value
    const fn = selectionColumn.value.selectable
    return displayData.value.filter((row, i) => fn(row, i))
  })

  const isAllSelected = computed(() => {
    const selectable = selectableRows.value
    if (selectable.length === 0) return false
    return selectable.every(row => {
      const key = row._meta?._rowKey ?? row[props.rowKey ?? 'id']
      return selectedRowKeys.value.has(key)
    })
  })

  const isIndeterminate = computed(() => {
    const selected = selectableRows.value.filter(row => {
      const key = row._meta?._rowKey ?? row[props.rowKey ?? 'id']
      return selectedRowKeys.value.has(key)
    })
    return selected.length > 0 && selected.length < selectableRows.value.length
  })

  function toggleRowSelection(row: any, selected?: boolean) {
    const key = row._meta?._rowKey ?? row[props.rowKey ?? 'id']
    if (key === undefined) return

    const newSet = new Set(selectedRowKeys.value)
    const target = selected ?? !newSet.has(key)

    if (selectionColumn.value?.selectable) {
      const idx = displayData.value.indexOf(row)
      if (!selectionColumn.value.selectable(row, idx)) return
    }

    if (target) {
      newSet.add(key)
    } else {
      newSet.delete(key)
    }
    selectedRowKeys.value = newSet

    const selection = getSelectedRows()
    onSelect(selection, row)
    onSelectionChange(selection)
  }

  function toggleAllSelection() {
    const selectable = selectableRows.value
    const allSelected = selectable.every(row => {
      const key = row._meta?._rowKey ?? row[props.rowKey ?? 'id']
      return selectedRowKeys.value.has(key)
    })

    const newSet = new Set(selectedRowKeys.value)
    if (allSelected) {
      for (const row of selectable) {
        const key = row._meta?._rowKey ?? row[props.rowKey ?? 'id']
        newSet.delete(key)
      }
    } else {
      for (const row of selectable) {
        const key = row._meta?._rowKey ?? row[props.rowKey ?? 'id']
        newSet.add(key)
      }
    }
    selectedRowKeys.value = newSet

    const selection = getSelectedRows()
    onSelectionChange(selection)
  }

  function clearSelection() {
    selectedRowKeys.value = new Set()
  }

  function isRowSelected(row: any): boolean {
    const key = row._meta?._rowKey ?? row[props.rowKey ?? 'id']
    return selectedRowKeys.value.has(key)
  }

  function isRowSelectable(row: any, index: number): boolean {
    if (selectionColumn.value?.selectable) {
      return selectionColumn.value.selectable(row, index)
    }
    return true
  }

  function getSelectedRows(): any[] {
    return displayData.value.filter(row => isRowSelected(row))
  }

  return {
    selectedRowKeys,
    selectionColumn,
    selectableRows,
    isAllSelected,
    isIndeterminate,
    isRowSelected,
    isRowSelectable,
    toggleRowSelection,
    toggleAllSelection,
    clearSelection,
    getSelectedRows,
  }
}
