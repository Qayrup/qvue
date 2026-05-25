import { ref, watch, computed, type Ref } from 'vue'
import type { TableProps } from '../index'

export function useExpand(props: TableProps, emit: (e: 'expand-change', payload: { row: any; expanded: boolean }) => void) {
  const expandedRowKeys = ref<Set<string | number>>(new Set())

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

  function toggleRowExpansion(row: Record<string, any>, expanded?: boolean) {
    const key = getRowKey(row)
    const newSet = new Set(expandedRowKeys.value)
    const target = expanded ?? !newSet.has(key)

    if (target) {
      newSet.add(key)
    } else {
      newSet.delete(key)
    }
    expandedRowKeys.value = newSet
    emit('expand-change', { row, expanded: target })
  }

  function expandAll() {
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

  return {
    expandedRowKeys: expandedRowKeys as Ref<Set<string | number>>,
    isExpanded,
    toggleRowExpansion,
    expandAll,
  }
}
