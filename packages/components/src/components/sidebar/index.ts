import Sidebar from './Sidebar.vue'

export interface SidebarItem {
  text?: string
  link?: string
  icon?: string
  collapsed?: boolean
  items?: SidebarItem[]
}

export interface SidebarProps {
  items?: SidebarItem[]
  activePath?: string
  collapsed?: boolean
  collapsedWidth?: string
}

export interface SidebarEmits {
  (e: 'navigate', link: string): void
}

export { Sidebar }
export default Sidebar
