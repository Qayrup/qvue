import { createApp } from 'vue'
import QVue from '@qvue/components'
import App from './App.vue'

const app = createApp(App)
app.use(QVue)
app.mount('#app')
