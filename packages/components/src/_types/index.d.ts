export {}

declare module 'vue' {
  export interface GlobalComponents {
    QButton: typeof import('../components/button').Button
    QTable: typeof import('../components/table').Table & { expose: () => import('../components/table').TableInstance }
  }
}
