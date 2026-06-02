import { defineConfig } from 'vitepress'
import { resolve } from 'path'

export default defineConfig({
  title: 'QVue',
  description: 'A native Vue 3 component library',
  lang: 'zh-CN',
  vite: {
    resolve: {
      alias: {
        '@qvue/components': resolve(__dirname, '../../components/src/index.ts'),
      },
    },
  },
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/introduction' },
      { text: '组件', link: '/components/button' },
    ],
    sidebar: {
      '/guide/': [
        { text: '快速开始', link: '/guide/introduction', icon: '' },
        { text: '颜色系统', link: '/guide/colors', icon: '' },
      ],
      '/components/': [
        {
          text: 'Basic',
          icon: 'basic',
          collapsed: false,
          items: [
            { text: 'Button 按钮', link: '/components/button', icon: 'button' },
          ],
        },
        {
          text: 'Form',
          icon: 'form',
          collapsed: false,
          items: [
            { text: 'Checkbox 多选框', link: '/components/checkbox', icon: 'checkbox' },
            { text: 'Radio 单选框', link: '/components/radio', icon: 'radio' },
          ],
        },
        {
          text: 'Data',
          icon: 'data',
          collapsed: false,
          items: [
            { text: 'Table 表格', link: '/components/table', icon: 'table' },
          ],
        },
        {
          text: 'Navigation',
          icon: 'navigation',
          collapsed: false,
          items: [
            { text: 'Menu 菜单', link: '/components/menu', icon: 'menu' },
          ],
        },
      ],
    },
    socialLinks: [],
  },
})
