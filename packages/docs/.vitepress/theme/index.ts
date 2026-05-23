import DefaultTheme from 'vitepress/theme'
import QVue from '@qvue/components'
import type { Theme } from 'vitepress'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(QVue)
  },
} satisfies Theme
