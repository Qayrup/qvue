import type { Component } from 'vue'
import Menu from './Menu.vue'
import MenuItem from './MenuItem.vue'
import SubMenu from './SubMenu.vue'
import MenuItemGroup from './MenuItemGroup.vue'

// vue-router compatible route location (optional dependency)
export type RouteLocationRaw = string | Record<string, any>

// === Enums / Unions ===
export type MenuMode = 'vertical' | 'horizontal'
export type MenuTheme = 'light' | 'dark'
export type MenuTrigger = 'hover' | 'click'

// === Menu Item Data (data-driven mode) ===
export interface MenuItemData {
  key?: string | number
  label?: string
  icon?: Component
  disabled?: boolean
  route?: string | RouteLocationRaw
  href?: string
  target?: string
  children?: MenuItemData[]
  type?: 'item' | 'group' | 'divider'
  groupTitle?: string
}

// === Menu Props ===
export interface MenuProps {
  modelValue?: string | number
  defaultActive?: string | number
  defaultOpeneds?: (string | number)[]
  mode?: MenuMode
  collapsed?: boolean
  theme?: MenuTheme
  uniqueOpened?: boolean
  menuTrigger?: MenuTrigger
  router?: boolean
  collapseTransition?: boolean
  ellipsis?: boolean
  popperOffset?: number
  popperEffect?: 'dark' | 'light'
  popperClass?: string
  showTimeout?: number
  hideTimeout?: number
  teleported?: boolean
  items?: MenuItemData[]
  keyField?: string
  labelField?: string
  childrenField?: string
  disabledField?: string
  iconField?: string
}

// === SubMenu Props ===
export interface SubMenuProps {
  index: string | number
  title?: string
  disabled?: boolean
  icon?: Component
  popperOffset?: number
  teleported?: boolean
}

// === MenuItem Props ===
export interface MenuItemProps {
  index: string | number
  disabled?: boolean
  route?: string | RouteLocationRaw
  href?: string
  target?: string
  icon?: Component
}

// === MenuItemGroup Props ===
export interface MenuItemGroupProps {
  title?: string
}

// === Events ===
export interface MenuEmits {
  (e: 'update:modelValue', value: string | number): void
  (e: 'select', index: string | number, indexPath: (string | number)[], item: MenuItemData): void
  (e: 'open', index: string | number, indexPath: (string | number)[]): void
  (e: 'close', index: string | number, indexPath: (string | number)[]): void
}

// === Instance ===
export interface MenuInstance {
  open: (index: string | number) => void
  close: (index: string | number) => void
}

export { Menu, MenuItem, SubMenu, MenuItemGroup }
export default Menu
