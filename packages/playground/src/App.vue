<template>
  <div class="playground">
    <h1>QVue Component Library</h1>

    <section>
      <h2>Button - Types</h2>
      <div class="demo-row">
        <q-button type="default">Default</q-button>
        <q-button type="primary">Primary</q-button>
        <q-button type="success">Success</q-button>
        <q-button type="warning">Warning</q-button>
        <q-button type="danger">Danger</q-button>
        <q-button type="info">Info</q-button>
      </div>
    </section>

    <section>
      <h2>Button - Sizes</h2>
      <div class="demo-row">
        <q-button type="primary" size="large">Large</q-button>
        <q-button type="primary">Default</q-button>
        <q-button type="primary" size="small">Small</q-button>
      </div>
    </section>

    <section>
      <h2>Button - States</h2>
      <div class="demo-row">
        <q-button type="primary" disabled>Disabled</q-button>
        <q-button type="primary" loading>Loading</q-button>
      </div>
    </section>

    <section>
      <h2>Button - Shapes</h2>
      <div class="demo-row">
        <q-button type="primary" round>Round</q-button>
        <q-button type="primary" circle>OK</q-button>
      </div>
    </section>

    <section>
      <h2>Button - Variants</h2>
      <div class="demo-row">
        <q-button type="primary" plain>Plain</q-button>
        <q-button type="primary" text>Text</q-button>
        <q-button type="danger" text>Text Danger</q-button>
      </div>
    </section>

    <section>
      <h2>Button - Events</h2>
      <div class="demo-row">
        <q-button type="primary" @click="count++">Clicked {{ count }} times</q-button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<style>
body {
  background: #f5f5f5;
  padding: 24px;
}

.playground {
  max-width: 960px;
  margin: 0 auto;
}

h1 {
  color: #303133;
  margin-bottom: 32px;
}

h2 {
  color: #606266;
  font-size: 16px;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e4e7ed;
}

section {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.demo-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
