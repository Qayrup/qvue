<template>
  <li
    ref="liRef"
    class="q-sub-menu"
    :class="{ 'is-opened': isOpened, 'is-disabled': disabled }"
    role="presentation"
  >
    <!-- Title trigger -->
    <div
      ref="titleRef"
      :class="titleClasses"
      :aria-expanded="isOpened"
      :aria-disabled="disabled"
      role="button"
      @click="onTitleClick"
      @mouseenter="onTitleHover"
      @mouseleave="onTitleLeave"
    >
      <span v-if="icon || parentContext" class="q-menu-item__icon">
        <component :is="icon" />
      </span>
      <span class="q-sub-menu__label">
        <slot name="title">{{ title }}</slot>
      </span>
      <span class="q-sub-menu__arrow" :class="{ 'is-opened': isOpened }">
        <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">
          <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
        </svg>
      </span>
    </div>

    <!-- Children (inline or popup) -->
    <template v-if="usePopup">
      <Teleport :to="teleportTarget" :disabled="!shouldTeleport">
        <div
          v-show="isOpened"
          ref="popupRef"
          class="q-menu--popup"
          :style="popupStyle"
          @mouseenter="onPopupEnter"
          @mouseleave="onPopupLeave"
        >
          <ul class="q-sub-menu__content" role="menu">
            <slot />
          </ul>
        </div>
      </Teleport>
    </template>
    <template v-else>
      <div
        ref="contentRef"
        class="q-sub-menu__content"
        :style="contentStyle"
      >
        <ul role="menu">
          <slot />
        </ul>
      </div>
    </template>
  </li>
</template>

<script lang="ts" setup>
import { ref, computed, provide, watch, onMounted, nextTick } from 'vue'
import type { SubMenuProps } from './index'
import { useMenuContextStrict, useSubMenuContext, SUBMENU_KEY } from './composables/useMenu'
import type { SubMenuContext } from './composables/useMenu'
import type { MenuItemData } from './index'

defineOptions({ name: 'QSubMenu' })

const props = withDefaults(defineProps<SubMenuProps>(), {
  disabled: false,
})

const menu = useMenuContextStrict()
const parentContext = useSubMenuContext()
const liRef = ref<HTMLElement>()
const titleRef = ref<HTMLElement>()
const popupRef = ref<HTMLElement>()
const contentRef = ref<HTMLElement>()

const isOpened = computed(() => menu.isOpened(props.index))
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
  children: [],
}))

// Provide submenu context for children
const subCtx: SubMenuContext = {
  indexPath,
  itemData,
}
provide(SUBMENU_KEY, subCtx)

// Determine if popup mode (horizontal mode or collapsed vertical)
const usePopup = computed(() => {
  return menu.mode.value === 'horizontal' || menu.collapsed.value
})

const shouldTeleport = computed(() => {
  return props.teleported !== undefined ? props.teleported : menu.teleported.value
})

const teleportTarget = computed(() => 'body')

const titleClasses = computed(() => [
  'q-sub-menu__title',
  {
    'is-active': menu.isActive(props.index),
    'is-disabled': props.disabled,
  },
])

// Popup position computed
const popupStyle = ref<Record<string, string>>({})
let hoverTimer: ReturnType<typeof setTimeout> | null = null
let leaveTimer: ReturnType<typeof setTimeout> | null = null

function updatePopupPosition() {
  if (!usePopup.value || !titleRef.value || !popupRef.value) return

  const titleRect = titleRef.value.getBoundingClientRect()
  const offset = props.popperOffset ?? menu.popperOffset.value

  if (menu.mode.value === 'horizontal') {
    popupStyle.value = {
      position: 'fixed',
      top: `${titleRect.bottom + offset}px`,
      left: `${titleRect.left}px`,
    }
  } else {
    // Collapsed vertical: popup to the right
    popupStyle.value = {
      position: 'fixed',
      top: `${titleRect.top}px`,
      left: `${titleRect.right + offset}px`,
    }
  }
}

watch(isOpened, (val) => {
  if (val) {
    nextTick(updatePopupPosition)
  }
})

// Inline collapse content height
const contentHeight = ref<string>('0px')

function updateContentHeight() {
  if (usePopup.value) return
  if (!contentRef.value) return

  const ul = contentRef.value.querySelector('ul')
  if (!ul) { contentHeight.value = '0px'; return }

  if (!menu.collapseTransition.value) {
    contentHeight.value = isOpened.value ? 'auto' : '0px'
    return
  }

  if (isOpened.value) {
    contentHeight.value = `${ul.scrollHeight}px`
  } else {
    contentHeight.value = `${ul.scrollHeight}px`
    requestAnimationFrame(() => {
      contentHeight.value = '0px'
    })
  }
}

watch(isOpened, updateContentHeight)
onMounted(updateContentHeight)

const contentStyle = computed(() => ({
  height: menu.collapseTransition.value ? contentHeight.value : (isOpened.value ? 'auto' : '0px'),
}))

// Event handlers
function open() {
  if (props.disabled) return
  menu.onSubMenuOpen(props.index, indexPath.value)
  nextTick(updatePopupPosition)
}

function close() {
  menu.onSubMenuClose(props.index, indexPath.value)
}

function clearTimers() {
  if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null }
  if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null }
}

function onTitleClick() {
  if (props.disabled) return
  if (menu.menuTrigger.value !== 'click' && !usePopup.value) {
    // For vertical inline mode, toggle on click regardless
  }
  if (isOpened.value) {
    close()
  } else {
    open()
  }
}

function onTitleHover() {
  if (props.disabled) return
  if (menu.menuTrigger.value === 'click') return
  clearTimers()
  if (isOpened.value) return
  hoverTimer = setTimeout(() => open(), menu.showTimeout.value)
}

function onTitleLeave() {
  clearTimers()
  if (!isOpened.value) return
  // Only auto-close for popup mode
  if (usePopup.value) {
    leaveTimer = setTimeout(() => close(), menu.hideTimeout.value)
  }
}

function onPopupEnter() {
  if (menu.menuTrigger.value === 'click') return
  clearTimers()
}

function onPopupLeave() {
  if (menu.menuTrigger.value === 'click') return
  clearTimers()
  leaveTimer = setTimeout(() => close(), menu.hideTimeout.value)
}
</script>
