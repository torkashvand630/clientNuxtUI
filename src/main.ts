import "vue-toastification/dist/index.css";
import "./assets/styles/main.css";
import "./assets/styles/css.css";
import "./assets/styles/dash.css";
import "./assets/main.css";
// import "./assets/styles/affinestyle.css";
import { createApp } from "vue";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import { createPinia } from 'pinia'
// @ts-ignore
import App from "./App.vue";
import ToastService from 'primevue/toastservice';
import router from './router/index';
import { registerSW } from 'virtual:pwa-register'
import {registerCustomSW} from "src/plugins/registerCustomSW.ts";
import Ripple from 'primevue/ripple';
import ConfirmationService from 'primevue/confirmationservice';
import Toast, {type PluginOptions } from "vue-toastification";
//import ui from '@nuxt/ui/vue-plugin';
console.log('start22')
registerCustomSW()
const options: PluginOptions = {
    transition: "Vue-Toastification__fade",
    // @ts-ignore
    position: "bottom-center",
    hideProgressBar: true,
    icon: false,
   // showCloseButtonOnHover: true

    // You can set your default options here
};

const pinia = createPinia()
const app = createApp(App).use(router);
app.use(Toast, options);
app.use(PrimeVue, {
    ripple: true ,
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: ".p-dark",
        },
    },
    license: 'eyJpZCI6ImI2YmY3NmVjLTk2NzQtNDgxNS05ZTI5LTE2ZjA5MmJiZjQ0ZSIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3ODU4MzM1NjgsImV4cCI6MTgxNzM2OTU2OH0.MAtPqbp65juM-DoEI6Gu80nREU8SYCDCEENqan4v61keyJUUJtFurq5ZcQRQvgyeEwKG6iSKWj3cJYFQn5F_CQ'
});
//app.use(ui)
app.directive('ripple', Ripple);
app.use(pinia)
app.use(ToastService);
app.use(ConfirmationService);
app.mount("#app");
