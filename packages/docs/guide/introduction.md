# 快速开始

## 安装

```bash
pnpm add @qvue/components
```

## 全局注册

```ts
import { createApp } from 'vue'
import QVue from '@qvue/components'
import App from './App.vue'

const app = createApp(App)
app.use(QVue)
app.mount('#app')
```

## 按需引入

```vue
<script setup>
import { Button } from '@qvue/components'
</script>

<template>
  <q-button type="primary">按钮</q-button>
</template>
```

## 自定义主题

QVue 所有颜色通过 CSS 变量暴露，覆盖即可换肤：

```css
:root {
  --q-color-primary: #6c5ce7;
  --q-color-success: #00b894;
  --q-color-warning: #fdcb6e;
  --q-color-danger: #d63031;
  --q-border-radius-base: 8px;
}
```

完整的 CSS 变量列表见 [颜色系统](/guide/colors)。

## 开发

```bash
# 启动开发环境
pnpm dev

# 构建组件库
pnpm build

# 类型检查
pnpm typecheck

# 文档预览
pnpm docs:dev
```
