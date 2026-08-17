<script setup>

import initApp from "src/plugins/initApp.js";

import BasicToast from "src/ui/myToast/basicToast.vue";


initApp.init()
</script>

<template>
<!--  <Toast/>-->
  <basic-toast></basic-toast>
<!--<base-page />-->
  <router-view></router-view>
</template>
