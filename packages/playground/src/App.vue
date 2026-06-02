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

    <section>
      <h2>Table - 基础</h2>
      <q-table :data="tableData" :columns="tableColumns" />
    </section>

    <section>
      <h2>Table - Border & Stripe</h2>
      <q-table :data="tableData" :columns="tableColumns" stripe border />
    </section>

    <section>
      <h2>Table - Empty</h2>
      <q-table :data="[]" :columns="tableColumns" empty-text="没有数据" />
    </section>

    <section>
      <h2>Table - Loading</h2>
      <q-table :data="tableData" :columns="tableColumns" loading />
    </section>

    <section>
      <h2>Menu - 垂直模式 (模板插槽)</h2>
      <q-menu v-model="activeMenu" :default-openeds="['sub1']" style="width: 240px;">
        <q-menu-item index="1" :icon="HomeIcon">首页</q-menu-item>
        <q-sub-menu index="sub1" title="系统管理" :icon="SettingIcon">
          <q-menu-item index="2-1">用户管理</q-menu-item>
          <q-menu-item index="2-2" disabled>角色管理</q-menu-item>
          <q-menu-item index="2-3">权限配置</q-menu-item>
        </q-sub-menu>
        <q-menu-item-group title="帮助">
          <q-menu-item index="3-1">使用文档</q-menu-item>
          <q-menu-item index="3-2">关于我们</q-menu-item>
        </q-menu-item-group>
      </q-menu>
      <p style="margin-top: 12px; color: #606266;">当前选中: {{ activeMenu }}</p>
    </section>

    <section>
      <h2>Menu - 垂直模式 (深色主题)</h2>
      <q-menu v-model="activeMenu2" theme="dark" style="width: 240px;">
        <q-menu-item index="a" :icon="HomeIcon">首页</q-menu-item>
        <q-menu-item index="b" :icon="SettingIcon">设置</q-menu-item>
        <q-menu-item index="c" :icon="UserIcon">个人中心</q-menu-item>
      </q-menu>
      <p style="margin-top: 12px; color: #606266;">当前选中: {{ activeMenu2 }}</p>
    </section>

    <section>
      <h2>Menu - 水平模式</h2>
      <q-menu v-model="activeMenu3" mode="horizontal">
        <q-menu-item index="h1">首页</q-menu-item>
        <q-sub-menu index="h2" title="产品">
          <q-menu-item index="h2-1">产品A</q-menu-item>
          <q-menu-item index="h2-2">产品B</q-menu-item>
          <q-menu-item index="h2-3">产品C</q-menu-item>
        </q-sub-menu>
        <q-menu-item index="h3">关于</q-menu-item>
        <q-menu-item index="h4" disabled>联系</q-menu-item>
      </q-menu>
      <p style="margin-top: 12px; color: #606266;">当前选中: {{ activeMenu3 }}</p>
    </section>

    <section>
      <h2>Menu - 数据驱动模式</h2>
      <q-menu v-model="activeMenu4" :items="dataMenu" style="width: 240px;" />
      <p style="margin-top: 12px; color: #606266;">当前选中: {{ activeMenu4 }}</p>
    </section>

    <section>
      <h2>Menu - 手风琴模式</h2>
      <q-menu v-model="activeMenu5" unique-opened :default-openeds="['a1']" style="width: 240px;">
        <q-sub-menu index="a1" title="导航一">
          <q-menu-item index="a1-1">选项1</q-menu-item>
          <q-menu-item index="a1-2">选项2</q-menu-item>
        </q-sub-menu>
        <q-sub-menu index="a2" title="导航二">
          <q-menu-item index="a2-1">选项3</q-menu-item>
          <q-menu-item index="a2-2">选项4</q-menu-item>
        </q-sub-menu>
        <q-sub-menu index="a3" title="导航三">
          <q-menu-item index="a3-1">选项5</q-menu-item>
        </q-sub-menu>
      </q-menu>
    </section>

    <section>
      <h2>Menu - 折叠模式</h2>
      <div style="display: flex; align-items: start; gap: 16px;">
        <button @click="collapsed = !collapsed" style="margin-bottom: 8px; padding: 4px 12px; cursor: pointer;">
          {{ collapsed ? '展开' : '折叠' }}
        </button>
      </div>
      <q-menu v-model="activeMenu6" :collapsed="collapsed" style="width: 240px;" :default-openeds="['c1']">
        <q-menu-item index="c-item1" :icon="HomeIcon">首页</q-menu-item>
        <q-sub-menu index="c1" title="系统管理" :icon="SettingIcon">
          <q-menu-item index="c1-1">用户管理</q-menu-item>
          <q-menu-item index="c1-2">角色管理</q-menu-item>
        </q-sub-menu>
        <q-menu-item index="c-item2" :icon="UserIcon">个人中心</q-menu-item>
      </q-menu>
    </section>

    <section>
      <h2>Checkbox - 独立使用</h2>
      <div class="demo-row">
        <q-checkbox v-model="cb1">默认</q-checkbox>
        <q-checkbox v-model="cb2" disabled>禁用</q-checkbox>
        <q-checkbox v-model="cb3" disabled>选中禁用</q-checkbox>
      </div>
      <p style="margin-top: 8px; color: #909399; font-size: 13px;">
        cb1={{ cb1 }}, cb2={{ cb2 }}, cb3={{ cb3 }}
      </p>
    </section>

    <section>
      <h2>Checkbox - indeterminate (全选)</h2>
      <div class="demo-row">
        <q-checkbox v-model="checkAllVal" :indeterminate="isIndeterminateVal" @change="onCheckAllChange">全选</q-checkbox>
        <q-checkbox-group v-model="checkedCities">
          <q-checkbox value="bj" border>北京</q-checkbox>
          <q-checkbox value="sh" border>上海</q-checkbox>
          <q-checkbox value="gz" border>广州</q-checkbox>
          <q-checkbox value="sz" border disabled>深圳</q-checkbox>
        </q-checkbox-group>
      </div>
      <p style="margin-top: 8px; color: #909399; font-size: 13px;">选中: {{ checkedCities.join(', ') || '无' }}</p>
    </section>

    <section>
      <h2>Checkbox - min/max</h2>
      <q-checkbox-group v-model="checkedLimit" :min="1" :max="2" border>
        <q-checkbox value="a">选项 A</q-checkbox>
        <q-checkbox value="b">选项 B</q-checkbox>
        <q-checkbox value="c">选项 C</q-checkbox>
        <q-checkbox value="d">选项 D</q-checkbox>
      </q-checkbox-group>
      <p style="margin-top: 8px; color: #909399; font-size: 13px;">最低1个 最多2个: {{ checkedLimit.join(', ') }}</p>
    </section>

    <section>
      <h2>Checkbox - 数据驱动 + 按钮主题</h2>
      <q-checkbox-group v-model="checkedBtns" :options="checkboxOptions" theme="button" />
      <p style="margin-top: 8px; color: #909399; font-size: 13px;">选中: {{ checkedBtns.join(', ') }}</p>
    </section>

    <section>
      <h2>Radio - 独立使用</h2>
      <div class="demo-row">
        <q-radio v-model="radio1" value="a">选项 A</q-radio>
        <q-radio v-model="radio1" value="b">选项 B</q-radio>
        <q-radio v-model="radio1" value="c" disabled>选项 C</q-radio>
      </div>
      <p style="margin-top: 8px; color: #909399; font-size: 13px;">radio1 = {{ radio1 }}</p>
    </section>

    <section>
      <h2>Radio - 模板模式 + size/border</h2>
      <q-radio-group v-model="radio2" size="large" border>
        <q-radio value="a">大型 A</q-radio>
        <q-radio value="b">大型 B</q-radio>
        <q-radio value="c">大型 C</q-radio>
      </q-radio-group>
      <p style="margin-top: 8px; color: #909399; font-size: 13px;">radio2 = {{ radio2 }}</p>
    </section>

    <section>
      <h2>Radio - 数据驱动 button 主题</h2>
      <q-radio-group v-model="radio3" :options="['北京', '上海', '广州', '深圳']" theme="button" variant="outline" />
      <p style="margin-top: 12px; color: #909399; font-size: 13px;">outline: {{ radio3 }}</p>
      <q-radio-group v-model="radio4" :options="['日报', '周报', '月报']" theme="button" variant="filled" style="margin-top: 12px;" />
      <p style="margin-top: 8px; color: #909399; font-size: 13px;">filled: {{ radio4 }}</p>
    </section>

    <section>
      <h2>Radio - allowUncheck</h2>
      <q-radio-group v-model="radio5" allow-uncheck>
        <q-radio value="opt1">选项1 (点击可取消)</q-radio>
        <q-radio value="opt2">选项2</q-radio>
        <q-radio value="opt3">选项3</q-radio>
      </q-radio-group>
      <p style="margin-top: 8px; color: #909399; font-size: 13px;">radio5 = {{ radio5 || '(未选中)' }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, h, type Component } from 'vue'

const count = ref(0)

// --- Table data ---
const tableData = [
  { id: 1, name: '张三', age: 28, city: '北京', status: '在线' },
  { id: 2, name: '李四', age: 35, city: '上海', status: '离线' },
  { id: 3, name: '王五', age: 22, city: '广州', status: '在线' },
  { id: 4, name: '赵六', age: 41, city: '深圳', status: '在线' },
  { id: 5, name: '孙七', age: 30, city: '杭州', status: '离线' },
]

const tableColumns = [
  { key: 'name', label: '姓名', width: 120 },
  { key: 'age', label: '年龄', width: 80, align: 'center' as const, sortable: true },
  { key: 'city', label: '城市', width: 120 },
  { key: 'status', label: '状态', width: 100, align: 'center' as const },
]

// --- Icons ---
const HomeIcon: Component = {
  render() {
    return h('svg', { viewBox: '0 0 24 24', width: '1em', height: '1em', fill: 'currentColor' }, [
      h('path', { d: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z' })
    ])
  }
}
const SettingIcon: Component = {
  render() {
    return h('svg', { viewBox: '0 0 24 24', width: '1em', height: '1em', fill: 'currentColor' }, [
      h('path', { d: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z' })
    ])
  }
}
const UserIcon: Component = {
  render() {
    return h('svg', { viewBox: '0 0 24 24', width: '1em', height: '1em', fill: 'currentColor' }, [
      h('path', { d: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' })
    ])
  }
}

// --- Menu state ---
const activeMenu = ref('1')
const activeMenu2 = ref('a')
const activeMenu3 = ref('h1')
const activeMenu4 = ref('d1')
const activeMenu5 = ref('a1-1')
const activeMenu6 = ref('c-item1')
const collapsed = ref(false)

const dataMenu = [
  { key: 'd1', label: '首页', icon: HomeIcon },
  { key: 'd2', label: '系统管理', icon: SettingIcon, children: [
    { key: 'd2-1', label: '用户管理' },
    { key: 'd2-2', label: '角色管理', disabled: true },
    { key: 'd2-3', label: '权限配置' },
  ]},
  { type: 'group' as const, groupTitle: '帮助', children: [
    { key: 'd3-1', label: '使用文档' },
    { key: 'd3-2', label: '关于我们' },
  ]},
]

// --- Checkbox state ---
const cb1 = ref(true)
const cb2 = ref(false)
const cb3 = ref(true)

const checkAllVal = ref(false)
const checkedCities = ref<string[]>(['bj', 'sh'])
const isIndeterminateVal = computed(() => checkedCities.value.length > 0 && checkedCities.value.length < 3)

function onCheckAllChange(val: boolean) {
  checkedCities.value = val ? ['bj', 'sh', 'gz'] : []
}
watch([checkedCities, () => checkAllVal.value], ([cities]) => {
  if (cities.length === 3) checkAllVal.value = true
  else if (cities.length === 0) checkAllVal.value = false
})

const checkedLimit = ref<string[]>(['a'])
const checkedBtns = ref<string[]>(['bj'])
const checkboxOptions = [
  { label: '北京', value: 'bj' },
  { label: '上海', value: 'sh' },
  { label: '广州', value: 'gz', disabled: true },
  { label: '深圳', value: 'sz' },
]

// --- Radio state ---
const radio1 = ref('a')
const radio2 = ref('b')
const radio3 = ref('北京')
const radio4 = ref('周报')
const radio5 = ref('opt1')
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
