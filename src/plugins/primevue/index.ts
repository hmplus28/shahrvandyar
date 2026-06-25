import type { App } from 'vue'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import ToastService from 'primevue/toastservice'
import Accordion from 'primevue/accordion'
import AccordionTab from 'primevue/accordiontab'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Toast from 'primevue/toast'

import 'primeicons/primeicons.css'

export function setupPrimeVue(app: App) {
  app.use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: '.dark',
        cssLayer: false,
      },
    },
  })
  app.use(ToastService)

  app.component('PButton', Button)
  app.component('PInputText', InputText)
  app.component('PPassword', Password)
  app.component('PCard', Card)
  app.component('PDialog', Dialog)
  app.component('PAccordion', Accordion)
  app.component('PAccordionTab', AccordionTab)
  app.component('PToast', Toast)
}
