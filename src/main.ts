import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from '@/App.vue'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import router from '@/router'

import '@/assets/css/main.css'

const app = createApp(App)

app.component('DefaultLayout', DefaultLayout)

app.use(createPinia())
app.use(router)

app.mount('#app')
