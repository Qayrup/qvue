import type { InjectionKey, Ref, Component } from 'vue'
import { provide, inject, computed } from 'vue'
import type { MenuItemData } from '../index'

// === Context shape ===
export interface MenuContext {
  mode: Ref<'vertical' | 'horizontal'>
  theme: Ref<'light' | 'dark'>
  collapsed: Ref<boolean>
  activeIndex: Ref<string | number | undefined>
  openedIndices: Ref<Set<string | number>>
  uniqueOpened: Ref<boolean>
  menuTrigger: Ref<'hover' | 'click'>
  routerEnabled: Ref<boolean>
  collapseTransition: Ref<boolean>
  popperEffect: Ref<'dark' | 'light'>
  popperClass: Ref<string | undefined>
  popperOffset: Ref<number>
  showTimeout: Ref<number>
  hideTimeout: Ref<number>
  teleported: Ref<boolean>

  // Methods
  onItemClick: (index: string | number, indexPath: (string | number)[], item: MenuItemData) => void
  onSubMenuOpen: (index: string | number, indexPath: (string | number)[]) => void
  onSubMenuClose: (index: string | number, indexPath: (string | number)[]) => void
  isOpened: (index: string | number) => boolean
  isActive: (index: string | number) => boolean
  buildIndexPath: (index: string | number) => (string | number)[]

  // Methods exposed to user
  openSubMenu: (index: string | number) => void
  closeSubMenu: (index: string | number) => void
}

export const MENU_KEY: InjectionKey<MenuContext> = Symbol('q-menu')

export function useMenuContext(): MenuContext | null {
  return inject(MENU_KEY, null)
}

export function useMenuContextStrict(): MenuContext {
  const ctx = inject(MENU_KEY, null)
  if (!ctx) {
    throw new Error('<q-menu-item> / <q-sub-menu> must be used inside <q-menu>')
  }
  return ctx
}

// === SubMenu-level context: tracks this submenu's own indexPath ===
export interface SubMenuContext {
  indexPath: Ref<(string | number)[]>
  itemData: Ref<MenuItemData>
}

export const SUBMENU_KEY: InjectionKey<SubMenuContext> = Symbol('q-submenu')

export function useSubMenuContext(): SubMenuContext | null {
  return inject(SUBMENU_KEY, null)
}
