<script setup lang="ts">
import {useSettingsStore} from "src/room/settings/settingsStore.ts";
import {useLocalStore} from "src/stores/localStore.ts";
import {useControlStore} from "src/room/control/controlStore.ts";

const settingStore = useSettingsStore();
const t=useLocalStore().get
function toggle(){
  settingStore.title = t('Logout');
  settingStore.activeTab = 'control';
  settingStore.rDrawer = true;
  useControlStore().endMeetConfirm = false;
}
</script>

<template>
  <Button text severity="secondary"  rounded icon="pi pi-power-off" @click="toggle" aria-haspopup="true" />
</template>

<style scoped>

</style>
