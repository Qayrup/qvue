import type { App } from 'vue'
import './styles/index.scss'
import { Button } from './components/button'

export { Button }
export type { ButtonProps, ButtonEmits, ButtonType, ButtonSize, ButtonNativeType } from './components/button'

export const components = [Button] as const

export const install = (app: App) => {
  for (const comp of components) {
    app.component(comp.name || '', comp)
  }
}

const plugin = { install }
export { plugin }
export default plugin
