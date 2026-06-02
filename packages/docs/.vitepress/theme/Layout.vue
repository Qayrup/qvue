<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import QSidebar from './components/QSidebar.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #layout-top>
      <QSidebar />
    </template>
  </Layout>
</template>
