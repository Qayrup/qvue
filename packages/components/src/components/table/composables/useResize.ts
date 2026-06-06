import { ref, reactive, onUnmounted } from 'vue'
import type { TableColumn, TableProps } from '../index'

export function useResize(
  props: TableProps,
  onHeaderDragend: (column: TableColumn, newWidth: number, oldWidth: number) => void,
) {
  const columnWidths = reactive<Record<string, number>>({})
  const isResizing = ref(false)
  const resizingColumnKey = ref<string | null>(null)

  let startX = 0
  let startWidth = 0
  let resizeCol: TableColumn | null = null
  let rafId: number | null = null
  let lastEvent: MouseEvent | null = null

  function initWidths() {
    for (const col of allLeafColumns(props.columns)) {
      const key = col.columnKey ?? col.key
      if (col.width !== undefined) {
        const w = typeof col.width === 'number' ? col.width : parseFloat(col.width)
        if (!isNaN(w)) columnWidths[key] = w
      }
    }
  }

  initWidths()

  function handleResizeStart(e: MouseEvent, col: TableColumn) {
    e.preventDefault()
    const key = col.columnKey ?? col.key
    isResizing.value = true
    resizingColumnKey.value = key
    startX = e.clientX
    const w = col.width ? (typeof col.width === 'number' ? col.width : parseFloat(col.width)) : 100
    startWidth = columnWidths[key] ?? (isNaN(w) ? 100 : w)
    resizeCol = col
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }

  function onMove(e: MouseEvent) {
    if (!resizeCol) return
    lastEvent = e
    if (rafId !== null) return
    rafId = requestAnimationFrame(() => {
      rafId = null
      if (!resizeCol || !lastEvent) return
      const key = resizingColumnKey.value!
      const delta = lastEvent.clientX - startX
      const mw = resizeCol.minWidth ? (typeof resizeCol.minWidth === 'number' ? resizeCol.minWidth : parseFloat(resizeCol.minWidth)) : 40
      const minW = isNaN(mw) ? 40 : mw
      const newWidth = Math.max(minW, startWidth + delta)
      columnWidths[key] = newWidth
    })
  }

  function onUp(_e: MouseEvent) {
    if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
      // Apply final delta from last mousemove event before canceling RAF
      if (resizeCol && lastEvent && resizingColumnKey.value) {
        const key = resizingColumnKey.value
        const delta = lastEvent.clientX - startX
        const mw = resizeCol.minWidth ? (typeof resizeCol.minWidth === 'number' ? resizeCol.minWidth : parseFloat(resizeCol.minWidth)) : 40
        const minW = isNaN(mw) ? 40 : mw
        columnWidths[key] = Math.max(minW, startWidth + delta)
      }
    }
    const col = resizeCol
    const key = resizingColumnKey.value!
    const oldWidth = startWidth
    const newWidth = columnWidths[key]

    document.removeEventListener('mousemove', onMove)
    document.removeEventListener('mouseup', onUp)
    document.body.style.cursor = ''
    document.body.style.userSelect = ''

    isResizing.value = false
    resizingColumnKey.value = null
    resizeCol = null

    if (col && newWidth !== oldWidth) {
      onHeaderDragend(col, newWidth, oldWidth)
    }
  }

  onUnmounted(() => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
    document.removeEventListener('mousemove', onMove)
    document.removeEventListener('mouseup', onUp)
    document.body.style.cursor = ''
    document.body.style.userSelect = ''
  })

  return {
    columnWidths,
    isResizing,
    resizingColumnKey,
    handleResizeStart,
  }
}

function allLeafColumns(columns: TableColumn[]): TableColumn[] {
  return columns.flatMap(col => {
    if (col.children && col.children.length > 0) {
      return allLeafColumns(col.children)
    }
    return [col]
  })
}
