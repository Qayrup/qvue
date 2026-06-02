import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import QVue from '@qvue/components'
import type { Theme } from 'vitepress'
import './styles/sidebar.scss'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.use(QVue)
  },
} satisfies Theme
