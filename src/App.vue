<script setup>

import initApp from "src/plugins/initApp.js";

import BasicToast from "src/ui/myToast/basicToast.vue";


initApp.init()
</script>

<template>
  <UApp>
    <basic-toast></basic-toast>
    <!--<base-page />-->
    <router-view></router-view>
  </UApp>
</template>
