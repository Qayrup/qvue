export {}

declare module 'vue' {
  export interface GlobalComponents {
    QButton: typeof import('../components/button').Button
  }
}
