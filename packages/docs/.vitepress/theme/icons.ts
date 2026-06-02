import { h, type FunctionalComponent } from 'vue'

const icon = (d: string, viewBox = '0 0 24 24'): FunctionalComponent =>
  () => h('svg', {
    viewBox,
    width: 18, height: 18,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 2,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    class: 'q-sidebar-icon',
  }, [h('path', { d })])

export const icons: Record<string, FunctionalComponent> = {
  // Categories
  basic: icon('M4 6h16M4 12h16M4 18h16'), // list/stack
  form: icon('M9 11l3 3L22 4 M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11'), // form/checklist
  data: icon('M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z'), // grid
  navigation: icon('M3 12h18M3 6h18M3 18h18 M8 6v12 M16 6v12'), // menu with lines

  // Components
  button: icon('M4 6c0-1.1.9-2 2-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z M9 12h6'),
  checkbox: icon('M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z M17 9l-6 6-3-3'),
  'checkbox-group': icon('M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z M17 9l-6 6-3-3 M5 5l-2 2 2 2'),
  radio: icon('M12 2a10 10 0 100 20 10 10 0 000-20z M12 7a5 5 0 100 10 5 5 0 000-10z'),
  'radio-group': icon('M12 2a10 10 0 100 20 10 10 0 000-20z M12 7a5 5 0 100 10 5 5 0 000-10z M16 8a4 4 0 010 8'),
  table: icon('M3 3h18v18H3z M3 9h18 M3 15h18 M9 3v18 M15 3v18'),
  menu: icon('M4 6h16 M4 12h10 M4 18h16 M18 14l3 3-3 3'),
}

export function getIcon(name: string): FunctionalComponent | undefined {
  return icons[name]
}
