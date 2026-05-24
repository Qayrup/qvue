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
        { text: '快速开始', link: '/guide/introduction' },
        { text: '颜色系统', link: '/guide/colors' },
      ],
      '/components/': [
        { text: 'Button 按钮', link: '/components/button' },
        { text: 'Table 表格', link: '/components/table' },
      ],
    },
    socialLinks: [],
  },
})
