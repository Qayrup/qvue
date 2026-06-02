import type { App } from 'vue'
import './styles/index.scss'
import { Button } from './components/button'
import { Table } from './components/table'
import { Menu, MenuItem, SubMenu, MenuItemGroup } from './components/menu'

export { Button, Table, Menu, MenuItem, SubMenu, MenuItemGroup }
export type { ButtonProps, ButtonEmits, ButtonType, ButtonSize, ButtonNativeType } from './components/button'
export type {
  TableProps,
  TableEmits,
  TableColumn,
  TableInstance,
  TableSize,
  ColumnType,
  ColumnAlign,
  SortOrder,
  FixedDirection,
  FilterOption,
  FilterChangePayload,
  SortChangePayload,
  CellEventPayload,
  RowEventPayload,
  HeaderRowCell,
  FlatRow,
  RowMeta,
  TooltipOptions,
} from './components/table'
export type {
  MenuProps,
  MenuEmits,
  MenuItemData,
  MenuInstance,
  MenuMode,
  MenuTheme,
  MenuTrigger,
  SubMenuProps,
  MenuItemProps,
  MenuItemGroupProps,
} from './components/menu'

export const components = [Button, Table, Menu, MenuItem, SubMenu, MenuItemGroup] as const

export const install = (app: App) => {
  for (const comp of components) {
    app.component(comp.name || '', comp)
  }
}

const plugin = { install }
export { plugin }
export default plugin
