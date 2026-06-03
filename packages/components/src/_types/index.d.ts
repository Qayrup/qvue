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
    QContainer: typeof import('../components/container').Container
    QHeader: typeof import('../components/container').Header
    QAside: typeof import('../components/container').Aside
    QMain: typeof import('../components/container').Main
    QFooter: typeof import('../components/container').Footer
    QSidebar: typeof import('../components/sidebar').Sidebar
    QNavbar: typeof import('../components/navbar').Navbar
    QRow: typeof import('../components/row').Row
    QCol: typeof import('../components/col').Col
    QSpace: typeof import('../components/space').Space
    QDivider: typeof import('../components/divider').Divider
    QCard: typeof import('../components/card').Card
    QTabs: typeof import('../components/tabs').Tabs
    QTabPane: typeof import('../components/tabs').TabPane
    QCollapse: typeof import('../components/collapse').Collapse
    QCollapseItem: typeof import('../components/collapse').CollapseItem
    QSplit: typeof import('../components/split').Split
    QSplitPane: typeof import('../components/split').SplitPane
    QSkeleton: typeof import('../components/skeleton').Skeleton
    QAffix: typeof import('../components/affix').Affix
    QBackTop: typeof import('../components/backtop').BackTop
    QScrollbar: typeof import('../components/scrollbar').Scrollbar
    QAnchor: typeof import('../components/anchor').Anchor
    QEmpty: typeof import('../components/empty').Empty
    QResult: typeof import('../components/result').Result
  }
}
