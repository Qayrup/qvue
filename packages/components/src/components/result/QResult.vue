<script lang="ts" setup>
import { computed } from 'vue'
import type { ResultProps } from './index'

defineOptions({ name: 'QResult' })

const props = withDefaults(defineProps<ResultProps>(), {
  status: 'info',
})

const STATUS_ICONS: Record<string, { name: string; color: string }> = {
  success: { name: 'success', color: 'var(--q-color-success, #67c23a)' },
  info: { name: 'info', color: 'var(--q-color-info, #909399)' },
  warning: { name: 'warning', color: 'var(--q-color-warning, #e6a23c)' },
  error: { name: 'error', color: 'var(--q-color-danger, #f56c6c)' },
  '404': { name: '404', color: 'var(--q-text-placeholder, #c0c4cc)' },
  '403': { name: '403', color: 'var(--q-text-placeholder, #c0c4cc)' },
  '500': { name: '500', color: 'var(--q-text-placeholder, #c0c4cc)' },
}

const icon = computed(() => STATUS_ICONS[props.status ?? 'info'])
</script>

<template>
  <div :class="['q-result', `q-result--${status}`]">
    <div v-if="$slots.icon" class="q-result__icon">
      <slot name="icon" />
    </div>
    <div v-else-if="status" class="q-result__icon">
      <!-- Success -->
      <svg v-if="status === 'success'" viewBox="0 0 64 64" width="64" height="64">
        <circle cx="32" cy="32" r="30" fill="none" :stroke="icon.color" stroke-width="4"/>
        <path d="M20 32l8 8 16-16" :stroke="icon.color" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <!-- Error -->
      <svg v-else-if="status === 'error'" viewBox="0 0 64 64" width="64" height="64">
        <circle cx="32" cy="32" r="30" fill="none" :stroke="icon.color" stroke-width="4"/>
        <path d="M24 24l16 16M40 24l-16 16" :stroke="icon.color" stroke-width="4" fill="none" stroke-linecap="round"/>
      </svg>
      <!-- Warning -->
      <svg v-else-if="status === 'warning'" viewBox="0 0 64 64" width="64" height="64">
        <path d="M32 8L4 56h56L32 8z" fill="none" :stroke="icon.color" stroke-width="4" stroke-linejoin="round"/>
        <path d="M32 26v10M32 44v2" :stroke="icon.color" stroke-width="4" stroke-linecap="round"/>
      </svg>
      <!-- Info -->
      <svg v-else-if="status === 'info'" viewBox="0 0 64 64" width="64" height="64">
        <circle cx="32" cy="32" r="30" fill="none" :stroke="icon.color" stroke-width="4"/>
        <path d="M32 28v16M32 20v2" :stroke="icon.color" stroke-width="4" stroke-linecap="round"/>
      </svg>
      <!-- HTTP errors -->
      <svg v-else viewBox="0 0 64 64" width="64" height="64">
        <text x="32" y="38" text-anchor="middle" :fill="icon.color" font-size="20" font-weight="bold">{{ status }}</text>
      </svg>
    </div>

    <div v-if="$slots.title || title" class="q-result__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div v-if="$slots.subtitle || subtitle" class="q-result__subtitle">
      <slot name="subtitle">{{ subtitle }}</slot>
    </div>
    <div v-if="$slots.default" class="q-result__content">
      <slot />
    </div>
    <div v-if="$slots.extra" class="q-result__extra">
      <slot name="extra" />
    </div>
  </div>
</template>

<style lang="scss">
@use './result.scss';
</style>
