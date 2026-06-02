import type { App } from 'vue'
import './styles/index.scss'
import { Button } from './components/button'
import { Table } from './components/table'
import { Menu, MenuItem, SubMenu, MenuItemGroup } from './components/menu'
import { Checkbox, CheckboxGroup } from './components/checkbox'
import { Radio, RadioGroup } from './components/radio'
import { Container, Header, Aside, Main, Footer } from './components/container'
import { Sidebar } from './components/sidebar'
import { Navbar } from './components/navbar'

export { Button, Table, Menu, MenuItem, SubMenu, MenuItemGroup, Checkbox, CheckboxGroup, Radio, RadioGroup, Container, Header, Aside, Main, Footer, Sidebar, Navbar }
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
export type {
  CheckboxProps,
  CheckboxEmits,
  CheckboxGroupProps,
  CheckboxGroupEmits,
  CheckboxOption,
  CheckboxSize,
  CheckboxTheme,
  CheckboxVariant,
} from './components/checkbox'
export type {
  RadioProps,
  RadioEmits,
  RadioGroupProps,
  RadioGroupEmits,
  RadioOption,
  RadioOptionObj,
  RadioSize,
  RadioTheme,
  RadioVariant,
} from './components/radio'
export type { ContainerProps, HeaderProps, AsideProps, MainProps, FooterProps, ContainerDirection } from './components/container'
export type { SidebarProps, SidebarEmits, SidebarItem } from './components/sidebar'
export type { NavbarProps, NavbarEmits, NavItem } from './components/navbar'

export const components = [Button, Table, Menu, MenuItem, SubMenu, MenuItemGroup, Checkbox, CheckboxGroup, Radio, RadioGroup, Container, Header, Aside, Main, Footer, Sidebar, Navbar] as const

export const install = (app: App) => {
  for (const comp of components) {
    app.component(comp.name || '', comp)
  }
}

const plugin = { install }
export { plugin }
export default plugin
