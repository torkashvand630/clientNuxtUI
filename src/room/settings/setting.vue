<script setup lang="ts">
import {useSettingsStore} from "src/room/settings/settingsStore.ts";
import {useLocalStore} from "src/stores/localStore.ts";
import UserManager from "src/room/users/userManager.vue";
import File from "src/room/file/file.vue";
//import List from "src/room/file/list.vue";
import OfficeFile from "src/room/office/officeFile.vue";
import PlayerComponent from "src/room/player/playerComponent.vue";
import ControlVue from "src/room/control/controlVue.vue";
import RtcConfig from "src/room/settings/rtcConfig.vue";
import Record from "src/room/record/record.vue";

const setStore = useSettingsStore()
const localStore = useLocalStore()

</script>

<template>
  <Drawer v-model:visible="setStore.rDrawer" :header="setStore.title" :position="localStore.isRtl ? 'left' : 'right'"
          style="width: 520px; max-width: 100%">
    <user-manager v-if="setStore.activeTab=='userManager'"/>
    <file v-if="setStore.activeTab=='file'"/>
    <office-file v-if="setStore.activeTab=='office'"/>
    <player-component v-if="setStore.activeTab=='player' " />
    <control-vue v-if="setStore.activeTab=='control' " />
    <rtc-config v-if="setStore.activeTab=='rtcConfig' " />
    <record v-if="setStore.activeTab=='record' " />
  </Drawer>
</template>

<style scoped>

</style>
