export {}

declare module 'vue' {
  export interface GlobalComponents {
    QButton: typeof import('../components/button').Button
    QTable: typeof import('../components/table').Table & { expose: () => import('../components/table').TableInstance }
    QMenu: typeof import('../components/menu').Menu & { expose: () => import('../components/menu').MenuInstance }
    QMenuItem: typeof import('../components/menu').MenuItem
    QSubMenu: typeof import('../components/menu').SubMenu
    QMenuItemGroup: typeof import('../components/menu').MenuItemGroup
    QCheckbox: typeof import('../components/checkbox').Checkbox
    QCheckboxGroup: typeof import('../components/checkbox').CheckboxGroup
    QRadio: typeof import('../components/radio').Radio
    QRadioGroup: typeof import('../components/radio').RadioGroup
  }
}
