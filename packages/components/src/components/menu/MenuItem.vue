<template>
  <li
    :class="itemClasses"
    :aria-disabled="disabled"
    role="menuitem"
  >
    <component
      :is="tag"
      :to="routePath"
      :href="href"
      :target="href ? target : undefined"
      class="q-menu-item__inner"
      @click="handleClick"
    >
      <span v-if="icon || parentContext" class="q-menu-item__icon">
        <component :is="icon" />
      </span>
      <span class="q-menu-item__label">
        <slot />
      </span>
    </component>
  </li>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { MenuItemProps } from './index'
import { useMenuContextStrict, useSubMenuContext } from './composables/useMenu'
import type { MenuItemData } from './index'

defineOptions({ name: 'QMenuItem' })

const props = withDefaults(defineProps<MenuItemProps>(), {
  disabled: false,
})

const menu = useMenuContextStrict()
const parentContext = useSubMenuContext()

const indexPath = computed(() => {
  if (parentContext) {
    return [...parentContext.indexPath.value, props.index]
  }
  return [props.index]
})

const itemData = computed<MenuItemData>(() => ({
  key: props.index,
  icon: props.icon,
  disabled: props.disabled,
  route: props.route,
  href: props.href,
  target: props.target,
}))

const routePath = computed(() => {
  if (menu.routerEnabled.value && props.route) {
    return props.route
  }
  return undefined
})

const tag = computed(() => {
  if (routePath.value) return 'router-link'
  if (props.href) return 'a'
  return 'div'
})

const itemClasses = computed(() => [
  'q-menu-item',
  {
    'is-active': menu.isActive(props.index),
    'is-disabled': props.disabled,
  },
])

function handleClick(e: MouseEvent) {
  if (props.disabled) {
    e.preventDefault()
    e.stopPropagation()
    return
  }
  menu.onItemClick(props.index, indexPath.value, itemData.value)
}
</script>
