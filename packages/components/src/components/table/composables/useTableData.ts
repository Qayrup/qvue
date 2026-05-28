import { ref, watch, computed, type Ref } from 'vue'
import type { TableColumn, TableProps, FlatRow, RowMeta } from '../index'
import type { SortState } from './useSort'
import type { FilterState } from './useFilter'

export function useTableData(
  props: TableProps,
  sortState: Ref<SortState>,
  filterState: Ref<FilterState>,
  expandedRowKeys: Ref<Set<string | number>>,
  lazyChildrenCache?: Map<string | number, any[]>,
  preservedRowKeys?: Ref<Set<string | number>>,
) {
  // Flatten tree data
  const flatTreeData = computed<FlatRow[]>(() => {
    const hasTreeColumns = props.columns.some(c => c.type === 'expand')
    const treeProps = props.treeProps

    if (!hasTreeColumns && !treeProps) {
      return props.data.map((row, i) => ({
        ...row,
        _meta: {
          _rowKey: row[props.rowKey ?? 'id'] ?? i,
          _level: 0,
          _parentKey: null,
          _hasChildren: false,
          _expanded: false,
        },
      }))
    }

    const childrenKey = treeProps?.children ?? 'children'
    const hasChildrenKey = treeProps?.hasChildren
    const expanded = expandedRowKeys.value

    function flatten(nodes: Record<string, any>[], level: number, parentKey: string | number | null): FlatRow[] {
      return nodes.flatMap((node, i) => {
        const key = node[props.rowKey ?? 'id'] ?? `${parentKey ?? 'root'}-${i}`
        const loadChildren = node[childrenKey] ?? lazyChildrenCache?.get(key)
        const hasChildren = hasChildrenKey
          ? !!node[hasChildrenKey]
          : (loadChildren && loadChildren.length > 0)
        const isExp = expanded.has(key)
        const preserved = preservedRowKeys?.value
        const isPreserved = preserved?.has(key) ?? false
        const effectiveExpanded = isExp || isPreserved
        const meta: RowMeta = {
          _rowKey: key,
          _level: level,
          _parentKey: parentKey,
          _hasChildren: hasChildren ?? false,
          _expanded: isExp,
          _preserved: isPreserved && !isExp,
        }
        const flat: FlatRow = { ...node, _meta: meta }
        const result: FlatRow[] = [flat]
        if (effectiveExpanded && hasChildren && loadChildren) {
          result.push(...flatten(loadChildren, level + 1, key))
        }
        return result
      })
    }

    return flatten(props.data, 0, null)
  })

  // Apply filter
  const filteredData = computed<FlatRow[]>(() => {
    const fState = filterState.value
    const activeCols = props.columns.filter(c => c.filters && c.filters.length > 0)

    if (activeCols.length === 0) return flatTreeData.value

    return flatTreeData.value.filter(row => {
      return activeCols.every(col => {
        const key = col.columnKey ?? col.key
        const vals = fState.filterValues.get(key)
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
  })

  // Apply sort
  const displayData = computed<FlatRow[]>(() => {
    const s = sortState.value
    if (!s.sortColumnKey || !s.sortOrder) return filteredData.value

    const sortCol = props.columns.find(c => (c.columnKey ?? c.key) === s.sortColumnKey)
    if (!sortCol) return filteredData.value

    const order = s.sortOrder
    const factor = order === 'asc' ? 1 : -1

    const method = sortCol.sortMethod ?? ((a: any, b: any) => {
      const colKey = sortCol.sortBy ?? sortCol.key
      let va: any, vb: any

      if (typeof colKey === 'function') {
        va = colKey(a)
        vb = colKey(b)
      } else if (Array.isArray(colKey)) {
        va = colKey.map(k => a[k])
        vb = colKey.map(k => b[k])
      } else {
        va = a[colKey]
        vb = b[colKey]
      }

      if (va === vb) return 0
      if (va == null) return -1
      if (vb == null) return 1
      if (typeof va === 'number' && typeof vb === 'number') return va - vb
      return String(va).localeCompare(String(vb))
    })

    return [...filteredData.value].sort((a, b) => method(a, b) * factor)
  })

  // All leaf columns (includes special types for fixed positioning, slots, span)
  const flatColumns = computed<TableColumn[]>(() => {
    const result: TableColumn[] = []
    for (const col of props.columns) {
      if (col.children && col.children.length > 0) {
        const flattenCols = (cols: TableColumn[]): TableColumn[] => {
          return cols.flatMap(c => {
            if (c.children && c.children.length > 0) {
              return flattenCols(c.children)
            }
            return [c]
          })
        }
        result.push(...flattenCols(col.children))
      } else {
        result.push(col)
      }
    }
    return result
  })

  // Data-cell columns only (exclude selection, expand, index)
  const visibleColumns = computed<TableColumn[]>(() => {
    return flatColumns.value.filter(c => !c.type || c.type === 'default')
  })

  return {
    flatTreeData,
    filteredData,
    displayData,
    visibleColumns,
    flatColumns,
  }
}
