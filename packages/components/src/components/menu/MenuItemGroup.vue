<template>
  <li class="q-menu-item-group" role="group">
    <div v-if="title" class="q-menu-item-group__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <ul class="q-menu-item-group__items">
      <slot />
    </ul>
  </li>
</template>

<script lang="ts" setup>
import type { MenuItemGroupProps } from './index'

defineOptions({ name: 'QMenuItemGroup' })

defineProps<MenuItemGroupProps>()
</script>
