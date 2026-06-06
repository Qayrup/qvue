import { defineConfig } from 'vitepress'
import { resolve } from 'path'

export default defineConfig({
  lang: 'zh-CN',
  title: 'QVue',
  description: '轻量、现代、开箱即用的 Vue 3 组件库',
  base: '/qvue/',

  head: [['link', { rel: 'icon', href: '/favicon.ico' }]],

  vite: {
    resolve: {
      alias: {
        '@qvue/components': resolve(__dirname, '../../components/src/index.ts'),
      },
    },
  },

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/introduction' },
      { text: '组件', link: '/components/button' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/guide/introduction' },
            { text: '颜色系统', link: '/guide/colors' },
          ],
        },
      ],
      '/components/': [
        {
          text: 'Basic 基础',
          collapsed: false,
          items: [
            { text: 'Button 按钮', link: '/components/button' },
          ],
        },
        {
          text: 'Form 表单',
          collapsed: false,
          items: [
            { text: 'Checkbox 多选框', link: '/components/checkbox' },
            { text: 'Radio 单选框', link: '/components/radio' },
          ],
        },
        {
          text: 'Data 数据',
          collapsed: false,
          items: [
            { text: 'Table 表格', link: '/components/table' },
          ],
        },
        {
          text: 'Navigation 导航',
          collapsed: false,
          items: [
            { text: 'Menu 菜单', link: '/components/menu' },
            { text: 'Tabs 标签页', link: '/components/tabs' },
            { text: 'Anchor 锚点', link: '/components/anchor' },
          ],
        },
        {
          text: 'Layout 布局',
          collapsed: false,
          items: [
            { text: 'Container 容器', link: '/components/container' },
            { text: 'Sidebar 侧边栏', link: '/components/sidebar' },
            { text: 'Navbar 导航栏', link: '/components/navbar' },
            { text: 'Row 行', link: '/components/row' },
            { text: 'Col 列', link: '/components/col' },
            { text: 'Space 间距', link: '/components/space' },
            { text: 'Divider 分割线', link: '/components/divider' },
          ],
        },
        {
          text: 'Display 展示',
          collapsed: false,
          items: [
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Collapse 折叠面板', link: '/components/collapse' },
            { text: 'Split 分割面板', link: '/components/split' },
          ],
        },
        {
          text: 'Feedback 反馈',
          collapsed: false,
          items: [
            { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
            { text: 'Affix 固钉', link: '/components/affix' },
            { text: 'BackTop 回到顶部', link: '/components/backtop' },
            { text: 'Scrollbar 滚动条', link: '/components/scrollbar' },
            { text: 'Empty 空状态', link: '/components/empty' },
            { text: 'Result 结果', link: '/components/result' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/qayrup/qvue' },
    ],

    editLink: {
      pattern: 'https://github.com/qayrup/qvue/edit/master/packages/docs/:path',
      text: '在 GitHub 上编辑此页',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索' },
          modal: { noResultsText: '无结果', resetButtonTitle: '清除', displayDetails: '显示详情' },
        },
      },
    },

    lastUpdated: {
      text: '最后更新于',
    },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    outline: {
      label: '本页目录',
    },
  },

  markdown: {
    theme: { light: 'vitesse-light', dark: 'vitesse-dark' },
  },
})
