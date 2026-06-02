<template>
  <ul
    ref="ulRef"
    :class="menuClasses"
    role="menubar"
    :aria-orientation="mode"
  >
    <template v-if="hasItems">
      <template v-for="(item, idx) in items" :key="resolveKey(item, idx)">
        <div v-if="item.type === 'divider'" class="q-menu-divider" />

        <MenuItemGroup v-else-if="item.type === 'group'" :title="item.groupTitle">
          <template v-for="(child, ci) in item.children" :key="resolveKey(child, ci)">
            <SubMenu
              v-if="hasChildren(child)"
              :index="resolveKey(child, 0)"
              :title="resolveLabel(child)"
              :icon="resolveIcon(child)"
              :disabled="resolveDisabled(child)"
            >
              <RenderItems :items="child.children!" :fields="fields" />
            </SubMenu>
            <MenuItem
              v-else
              :index="resolveKey(child, 0)"
              :icon="resolveIcon(child)"
              :disabled="resolveDisabled(child)"
              :route="child.route"
              :href="child.href"
              :target="child.target"
            >
              {{ resolveLabel(child) }}
            </MenuItem>
          </template>
        </MenuItemGroup>

        <SubMenu
          v-else-if="hasChildren(item)"
          :index="resolveKey(item, idx)"
          :title="resolveLabel(item)"
          :icon="resolveIcon(item)"
          :disabled="resolveDisabled(item)"
        >
          <RenderItems :items="item.children!" :fields="fields" />
        </SubMenu>

        <MenuItem
          v-else
          :index="resolveKey(item, idx)"
          :icon="resolveIcon(item)"
          :disabled="resolveDisabled(item)"
          :route="item.route"
          :href="item.href"
          :target="item.target"
        >
          {{ resolveLabel(item) }}
        </MenuItem>
      </template>
    </template>
    <slot v-else />
  </ul>
</template>

<script lang="ts" setup>
import { ref, computed, provide, watch, toRef, onMounted, defineComponent, h, type VNode, type Component } from 'vue'
import type { MenuProps, MenuEmits, MenuItemData } from './index'
import { MENU_KEY } from './composables/useMenu'
import type { MenuContext } from './composables/useMenu'
import MenuItem from './MenuItem.vue'
import SubMenu from './SubMenu.vue'
import MenuItemGroup from './MenuItemGroup.vue'

defineOptions({ name: 'QMenu' })

const props = withDefaults(defineProps<MenuProps>(), {
  mode: 'vertical',
  collapsed: false,
  theme: 'light',
  uniqueOpened: false,
  menuTrigger: 'hover',
  router: false,
  collapseTransition: true,
  ellipsis: true,
  popperOffset: 6,
  popperEffect: 'dark',
  showTimeout: 300,
  hideTimeout: 300,
  teleported: true,
  defaultOpeneds: () => [],
  keyField: 'key',
  labelField: 'label',
  childrenField: 'children',
  disabledField: 'disabled',
  iconField: 'icon',
})

const emit = defineEmits<MenuEmits>()

const ulRef = ref<HTMLElement>()

// === State ===
const activeIndex = ref<string | number | undefined>(props.defaultActive)
const openedIndices = ref<Set<string | number>>(new Set(props.defaultOpeneds))

// Sync v-model
const activeIndexRef = computed({
  get: () => props.modelValue !== undefined ? props.modelValue : activeIndex.value,
  set: (val) => {
    activeIndex.value = val
  },
})

watch(() => props.modelValue, (v) => {
  activeIndex.value = v
})

// === Fields mapping ===
interface Fields {
  keyField: string
  labelField: string
  childrenField: string
  disabledField: string
  iconField: string
}
const fields = computed<Fields>(() => ({
  keyField: props.keyField,
  labelField: props.labelField,
  childrenField: props.childrenField,
  disabledField: props.disabledField,
  iconField: props.iconField,
}))

function resolveKey(item: MenuItemData, fallback: number): string | number {
  return (item as any)[fields.value.keyField] ?? item.key ?? fallback
}

function resolveLabel(item: MenuItemData): string {
  return (item as any)[fields.value.labelField] ?? item.label ?? ''
}

function hasChildren(item: MenuItemData): boolean {
  const children = (item as any)[fields.value.childrenField] ?? item.children
  return Array.isArray(children) && children.length > 0
}

function resolveIcon(item: MenuItemData): Component | undefined {
  return (item as any)[fields.value.iconField] ?? item.icon
}

function resolveDisabled(item: MenuItemData): boolean {
  return (item as any)[fields.value.disabledField] ?? item.disabled ?? false
}

const hasItems = computed(() => Array.isArray(props.items) && props.items.length > 0)

// === Methods ===
function isOpened(index: string | number): boolean {
  return openedIndices.value.has(index)
}

function isActive(index: string | number): boolean {
  return activeIndex.value === index
}

// Build an indexPath: a simple chain — since we don't maintain a tree, return [index]
// SubMenu will prepend its parent path
function buildIndexPath(index: string | number): (string | number)[] {
  return [index]
}

function onItemClick(index: string | number, indexPath: (string | number)[], item: MenuItemData) {
  activeIndex.value = index
  emit('update:modelValue', index)
  emit('select', index, indexPath, item)
}

function onSubMenuOpen(index: string | number, indexPath: (string | number)[]) {
  const next = new Set(openedIndices.value)
  if (props.uniqueOpened) {
    // Close siblings at the same level by clearing all and re-adding only this
    next.clear()
  }
  next.add(index)
  openedIndices.value = next
  emit('open', index, indexPath)
}

function onSubMenuClose(index: string | number, indexPath: (string | number)[]) {
  const next = new Set(openedIndices.value)
  next.delete(index)
  openedIndices.value = next
  emit('close', index, indexPath)
}

function openSubMenu(index: string | number) {
  const next = new Set(openedIndices.value)
  next.add(index)
  openedIndices.value = next
}

function closeSubMenu(index: string | number) {
  const next = new Set(openedIndices.value)
  next.delete(index)
  openedIndices.value = next
}

// === Provide context ===
const ctx: MenuContext = {
  mode: toRef(props, 'mode') as any,
  theme: toRef(props, 'theme') as any,
  collapsed: toRef(props, 'collapsed') as any,
  activeIndex,
  openedIndices,
  uniqueOpened: toRef(props, 'uniqueOpened') as any,
  menuTrigger: toRef(props, 'menuTrigger') as any,
  routerEnabled: toRef(props, 'router') as any,
  collapseTransition: toRef(props, 'collapseTransition') as any,
  popperEffect: toRef(props, 'popperEffect') as any,
  popperClass: toRef(props, 'popperClass') as any,
  popperOffset: toRef(props, 'popperOffset') as any,
  showTimeout: toRef(props, 'showTimeout') as any,
  hideTimeout: toRef(props, 'hideTimeout') as any,
  teleported: toRef(props, 'teleported') as any,
  onItemClick,
  onSubMenuOpen,
  onSubMenuClose,
  isOpened,
  isActive,
  buildIndexPath,
  openSubMenu,
  closeSubMenu,
}
provide(MENU_KEY, ctx)

// === Exposed methods ===
defineExpose({
  open: openSubMenu,
  close: closeSubMenu,
})

// === Classes ===
const menuClasses = computed(() => [
  'q-menu',
  `q-menu--${props.mode}`,
  `q-menu--${props.theme}`,
  {
    'is-collapsed': props.collapsed,
  },
])

// === Recursive items renderer (internal component for data-driven mode) ===
const RenderItems = defineComponent({
  name: 'RenderItems',
  props: {
    items: { type: Array as () => MenuItemData[], required: true },
    fields: { type: Object as () => Fields, required: true },
  },
  setup(renderProps) {
    function rKey(item: MenuItemData, fallback: number) {
      return (item as any)[renderProps.fields.keyField] ?? item.key ?? fallback
    }
    function rLabel(item: MenuItemData) {
      return (item as any)[renderProps.fields.labelField] ?? item.label ?? ''
    }
    function rChildren(item: MenuItemData) {
      return (item as any)[renderProps.fields.childrenField] ?? item.children
    }
    function rHasChildren(item: MenuItemData) {
      const ch = rChildren(item)
      return Array.isArray(ch) && ch.length > 0
    }
    function rIcon(item: MenuItemData) {
      return (item as any)[renderProps.fields.iconField] ?? item.icon
    }
    function rDisabled(item: MenuItemData) {
      return (item as any)[renderProps.fields.disabledField] ?? item.disabled ?? false
    }

    return () => {
      const nodes: VNode[] = []
      renderProps.items.forEach((item, idx) => {
        const key = rKey(item, idx)
        if (item.type === 'divider') {
          nodes.push(h('div', { key: `divider-${idx}`, class: 'q-menu-divider' }))
        } else if (item.type === 'group') {
          const children = rChildren(item) || []
          nodes.push(
            h(
              MenuItemGroup,
              { key: `group-${idx}`, title: item.groupTitle },
              {
                default: () =>
                  children.map((child: MenuItemData, ci: number) => {
                    const ck = rKey(child, ci)
                    if (rHasChildren(child)) {
                      return h(
                        SubMenu,
                        { key: ck, index: ck, title: rLabel(child), icon: rIcon(child), disabled: rDisabled(child) },
                        { default: () => renderChildren(rChildren(child) || []) },
                      )
                    }
                    return h(
                      MenuItem,
                      { key: ck, index: ck, icon: rIcon(child), disabled: rDisabled(child), route: child.route, href: child.href, target: child.target },
                      { default: () => rLabel(child) },
                    )
                  }),
              },
            ),
          )
        } else if (rHasChildren(item)) {
          nodes.push(
            h(
              SubMenu,
              { key, index: key, title: rLabel(item), icon: rIcon(item), disabled: rDisabled(item) },
              { default: () => renderChildren(rChildren(item) || []) },
            ),
          )
        } else {
          nodes.push(
            h(
              MenuItem,
              { key, index: key, icon: rIcon(item), disabled: rDisabled(item), route: item.route, href: item.href, target: item.target },
              { default: () => rLabel(item) },
            ),
          )
        }
      })
      return nodes
    }

    function renderChildren(children: MenuItemData[]): VNode[] {
      return children.map((child, ci) => {
        const ck = rKey(child, ci)
        if (child.type === 'divider') {
          return h('div', { key: `divider-${ci}`, class: 'q-menu-divider' })
        }
        if (rHasChildren(child)) {
          return h(
            SubMenu,
            { key: ck, index: ck, title: rLabel(child), icon: rIcon(child), disabled: rDisabled(child) },
            { default: () => renderChildren(rChildren(child) || []) },
          )
        }
        return h(
          MenuItem,
          { key: ck, index: ck, icon: rIcon(child), disabled: rDisabled(child), route: child.route, href: child.href, target: child.target },
          { default: () => rLabel(child) },
        )
      })
    }
  },
})
</script>

<style lang="scss">
@use './menu.scss';
</style>
