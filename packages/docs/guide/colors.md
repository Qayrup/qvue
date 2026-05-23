# 颜色系统

QVue 使用 CSS 变量管理颜色，支持运行时主题定制。

## 品牌色

每种品牌色提供一个色阶：`base` → `light-3` / `light-5` / `light-7` / `light-8` / `light-9`（递增变亮）和 `dark-2`（变暗）。

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `--q-color-white` | 白色 | `#ffffff` |
| `--q-color-black` | 黑色 | `#000000` |
| `--q-color-primary` | 主色 | `#409eff` |
| `--q-color-primary-light-3` | 主色 浅 30% | `mix(#fff, 30%)` |
| `--q-color-primary-light-5` | 主色 浅 50% | `mix(#fff, 50%)` |
| `--q-color-primary-light-7` | 主色 浅 70% | `mix(#fff, 70%)` |
| `--q-color-primary-light-8` | 主色 浅 80% | `mix(#fff, 80%)` |
| `--q-color-primary-light-9` | 主色 浅 90% | `mix(#fff, 90%)` |
| `--q-color-primary-dark-2` | 主色 暗 | `mix(#000, 20%)` |
| `--q-color-success` | 成功色 | `#67c23a` |
| `--q-color-warning` | 警告色 | `#e6a23c` |
| `--q-color-danger` | 危险色 | `#f56c6c` |
| `--q-color-info` | 信息色 | `#909399` |

成功/警告/危险/信息色同样有完整的 `light-3` ~ `light-9` 和 `dark-2` 色阶。

## 文字色

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `--q-text-primary` | 主要文字 | `#303133` |
| `--q-text-regular` | 常规文字 | `#606266` |
| `--q-text-secondary` | 次要文字 | `#909399` |
| `--q-text-placeholder` | 占位文字 | `#a8abb2` |
| `--q-text-disabled` | 禁用文字 | `#c0c4cc` |

## 边框色

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `--q-border-color-base` | 基础边框 | `#dcdfe6` |
| `--q-border-color-light` | 浅边框 | `#e4e7ed` |
| `--q-border-color-lighter` | 更浅边框 | `#ebeef5` |
| `--q-border-color-extra-light` | 极浅边框 | `#f2f6fc` |

## 背景色

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `--q-bg-color` | 页面背景 | `#ffffff` |
| `--q-bg-color-page` | 容器背景 | `#f2f3f5` |
| `--q-bg-color-disabled` | 禁用背景 | `#f5f7fa` |

## SCSS 变量

如果你在 SCSS 中构建，也可以直接覆盖 SCSS 变量：

```scss
// 在导入 QVue 样式前覆盖
$color-primary: #6c5ce7;
$border-radius-base: 8px;

@use '@qvue/components/src/styles/index.scss';
```
