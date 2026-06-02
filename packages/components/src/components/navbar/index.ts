import Navbar from './Navbar.vue'

export interface NavItem {
  text: string
  link: string
}

export interface NavbarProps {
  items?: NavItem[]
  activePath?: string
  height?: string
  logo?: string
}

export interface NavbarEmits {
  (e: 'navigate', link: string): void
}

export { Navbar }
export default Navbar
