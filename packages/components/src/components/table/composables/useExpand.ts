import { ref, watch, reactive, type Ref } from 'vue'
import type { TableProps } from '../index'

export function useExpand(props: TableProps, emit: (e: 'expand-change', payload: { row: any; expanded: boolean }) => void) {
  const expandedRowKeys = ref<Set<string | number>>(new Set())
  const lazyChildrenCache = reactive<Map<string | number, any[]>>(new Map())
  const loadingRowKeys = ref<Set<string | number>>(new Set())
  const preservedRowKeys = ref<Set<string | number>>(new Set())

  // Initialize
  function initExpand() {
    if (props.expandRowKeys) {
      expandedRowKeys.value = new Set(props.expandRowKeys)
    } else if (props.defaultExpandAll) {
      expandAll()
    }
  }

  initExpand()
  watch(() => props.expandRowKeys, (keys) => {
    if (keys) {
      expandedRowKeys.value = new Set(keys)
    }
  })

  function getRowKey(row: Record<string, any>): string | number {
    return row[props.rowKey ?? 'id']
  }

  function isExpanded(row: Record<string, any>): boolean {
    return expandedRowKeys.value.has(getRowKey(row))
  }

  function isRowLoading(row: Record<string, any>): boolean {
    const key = row._meta?._rowKey ?? getRowKey(row)
    return loadingRowKeys.value.has(key)
  }

  function toggleRowExpansion(row: Record<string, any>, expanded?: boolean) {
    const key = row._meta?._rowKey ?? getRowKey(row)
    const newSet = new Set(expandedRowKeys.value)
    const target = expanded ?? !newSet.has(key)

    if (target) {
      newSet.add(key)

      // Lazy loading: trigger load when expanding a node that has children hint but no data
      const tp = props.treeProps
      if (tp?.lazy && tp?.load) {
        const childrenKey = tp.children ?? 'children'
        const hasChildrenKey = tp.hasChildren
        const rowChildren = row[childrenKey]
        const cached = lazyChildrenCache.get(key)
        const hasChildren = hasChildrenKey
          ? !!row[hasChildrenKey]
          : (rowChildren && rowChildren.length > 0)
        const hasData = (rowChildren && rowChildren.length > 0) || (cached && cached.length > 0)

        if (hasChildren && !hasData) {
          const loadingSet = new Set(loadingRowKeys.value)
          loadingSet.add(key)
          loadingRowKeys.value = loadingSet

          tp.load(row, (children: any[]) => {
            lazyChildrenCache.set(key, children)
            const s = new Set(loadingRowKeys.value)
            s.delete(key)
            loadingRowKeys.value = s
          })
        }
      }
    } else {
      newSet.delete(key)
      if (props.preserveExpandedContent) {
        const pSet = new Set(preservedRowKeys.value)
        pSet.add(key)
        preservedRowKeys.value = pSet
      }
    }

    expandedRowKeys.value = newSet
    emit('expand-change', { row, expanded: target })
  }

  function expandAll() {
    preservedRowKeys.value = new Set()
    const keys = new Set<string | number>()
    const childrenKey = props.treeProps?.children ?? 'children'
    function walk(rows: Record<string, any>[]) {
      for (const row of rows) {
        const key = getRowKey(row)
        const children = row[childrenKey]
        if (children && children.length > 0) {
          keys.add(key)
          walk(children)
        }
      }
    }
    walk(props.data)
    expandedRowKeys.value = keys
  }

  function updateKeyChildren(key: string | number, data: any[]) {
    lazyChildrenCache.set(key, data)
  }

  return {
    expandedRowKeys: expandedRowKeys as Ref<Set<string | number>>,
    lazyChildrenCache,
    loadingRowKeys: loadingRowKeys as Ref<Set<string | number>>,
    preservedRowKeys: preservedRowKeys as Ref<Set<string | number>>,
    isExpanded,
    isRowLoading,
    toggleRowExpansion,
    expandAll,
    updateKeyChildren,
  }
}
