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
import { Row } from './components/row'
import { Col } from './components/col'
import { Space } from './components/space'
import { Divider } from './components/divider'
import { Card } from './components/card'
import { Tabs, TabPane } from './components/tabs'
import { Collapse, CollapseItem } from './components/collapse'
import { Split, SplitPane } from './components/split'
import { Skeleton } from './components/skeleton'
import { Affix } from './components/affix'
import { BackTop } from './components/backtop'
import { Scrollbar } from './components/scrollbar'
import { Anchor } from './components/anchor'
import { Empty } from './components/empty'
import { Result } from './components/result'

export {
  Button, Table, Menu, MenuItem, SubMenu, MenuItemGroup,
  Checkbox, CheckboxGroup, Radio, RadioGroup,
  Container, Header, Aside, Main, Footer,
  Sidebar, Navbar,
  Row, Col, Space, Divider,
  Card,
  Tabs, TabPane,
  Collapse, CollapseItem,
  Split, SplitPane,
  Skeleton, Affix, BackTop, Scrollbar, Anchor, Empty, Result,
}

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
export type { RowProps, RowJustify, RowAlign, GutterValue, ResponsiveGutter } from './components/row'
export type { ColProps, ColResponsiveProps, ColResponsiveValue } from './components/col'
export type { SpaceProps, SpaceDirection, SpaceSize, SpaceAlign } from './components/space'
export type { DividerProps, DividerDirection, DividerContentPosition } from './components/divider'
export type { CardProps, CardShadow } from './components/card'
export type { TabsProps, TabsEmits, TabPaneProps, TabsType, TabPosition } from './components/tabs'
export type { CollapseProps, CollapseEmits, CollapseItemProps } from './components/collapse'
export type { SplitProps, SplitPaneProps, SplitPaneEmits, SplitDirection } from './components/split'
export type { SkeletonProps, SkeletonVariant } from './components/skeleton'
export type { AffixProps, AffixEmits } from './components/affix'
export type { BackTopProps, BackTopEmits } from './components/backtop'
export type { ScrollbarProps, ScrollbarMode } from './components/scrollbar'
export type { AnchorProps, AnchorEmits, AnchorItem } from './components/anchor'
export type { EmptyProps, EmptyImage } from './components/empty'
export type { ResultProps, ResultStatus } from './components/result'

export const components = [
  Button, Table, Menu, MenuItem, SubMenu, MenuItemGroup,
  Checkbox, CheckboxGroup, Radio, RadioGroup,
  Container, Header, Aside, Main, Footer,
  Sidebar, Navbar,
  Row, Col, Space, Divider,
  Card,
  Tabs, TabPane,
  Collapse, CollapseItem,
  Split, SplitPane,
  Skeleton, Affix, BackTop, Scrollbar, Anchor, Empty, Result,
] as const

export const install = (app: App) => {
  for (const comp of components) {
    app.component(comp.name || '', comp)
  }
}

const plugin = { install }
export { plugin }
export default plugin
