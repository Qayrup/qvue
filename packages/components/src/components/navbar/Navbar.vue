<script lang="ts" setup>
import { computed, ref } from 'vue'
import type { NavbarProps, NavbarEmits } from './index'

defineOptions({ name: 'QNavbar' })

const props = withDefaults(defineProps<NavbarProps>(), {
  items: () => [],
  activePath: '',
  height: '60px',
  logo: '',
})

const emit = defineEmits<NavbarEmits>()

const mobileMenuOpen = ref(false)

function isItemActive(link: string): boolean {
  if (!props.activePath) return false
  return props.activePath.startsWith(link)
}

function onNavigate(link: string, event: MouseEvent) {
  event.preventDefault()
  mobileMenuOpen.value = false
  emit('navigate', link)
}

const navbarStyle = computed(() => ({
  height: props.height,
}))
</script>

<template>
  <header class="q-navbar" :style="navbarStyle">
    <div class="q-navbar__left">
      <slot name="logo">
        <a
          v-if="logo"
          class="q-navbar__logo"
          href="/"
          @click.prevent="$emit('navigate', '/')"
        >{{ logo }}</a>
      </slot>
    </div>

    <nav class="q-navbar__center" :class="{ 'is-mobile-open': mobileMenuOpen }">
      <slot>
        <a
          v-for="(item, idx) in items"
          :key="idx"
          :href="item.link"
          class="q-navbar__link"
          :class="{ 'is-active': isItemActive(item.link) }"
          @click="onNavigate(item.link, $event)"
        >{{ item.text }}</a>
      </slot>
    </nav>

    <div class="q-navbar__right">
      <slot name="actions" />
      <button
        class="q-navbar__hamburger"
        :class="{ 'is-active': mobileMenuOpen }"
        :aria-label="mobileMenuOpen ? '关闭菜单' : '打开菜单'"
        :aria-expanded="mobileMenuOpen"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <span class="q-navbar__hamburger-line" />
        <span class="q-navbar__hamburger-line" />
        <span class="q-navbar__hamburger-line" />
      </button>
    </div>
  </header>
</template>

<style lang="scss">
@use './navbar.scss';
</style>
