<script setup lang="ts">


import raiseHand from 'src/room/component/raiseHand/raiseHand.ts';
import { useUsersStore } from 'src/room/users/usersStore.ts';
import { useLocalStore } from 'src/stores/localStore';

import panelManager from "src/room/panelManager/panelManager.ts";
import IconHand from "src/assets/icon/iconHand.vue";

const us = useUsersStore();
const t = useLocalStore().get;
</script>

<template>
  <Button  text  severity="secondary"
          v-tooltip.bottom="{ value: t('raise_hand') }"
          size="small"  style=" padding: 3px"
          @click="raiseHand.iconClick()" aria-haspopup="true">
    <icon-hand :color="us.raiseHandColor=='' ? 'currentColor' : us.raiseHandColor" />

<!--    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" :fill="us.raiseHandColor=='' ? 'currentColor' : us.raiseHandColor"><path :d="symRoundedPanTool"/></svg>-->

  </Button>

</template>

<style scoped>

</style>
