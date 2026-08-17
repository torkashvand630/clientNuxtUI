<template>

  <Button text  severity="secondary" rounded icon="pi pi-ellipsis-v" @click="toggle" aria-haspopup="true"
          aria-controls="overlay_menu"/>
  <Menu ref="menu" id="overlay_menu"   :popup="true" style="margin-top: .3rem" :class="'BottomBarMenu_'+ layoutStore.topBarInBottom">
    <template #start>
      <div style="padding: 4px;margin-bottom: 0" class="!mb-0">
        <div  class="actionPanel">
<!--          <raise-hand />-->
          <config-btn />
          <layout-btn show-reverse-layout="false"    />
          <user-raction />
          <select-lang />
          <full-screen-btn />
          <volume-btn />

        </div>
        <divider class="!m-0 !mt-2"/>
      </div>

<!--      <div class="p-menu-separator" role="separator" data-pc-section="separator" style="margin: 5px"></div>-->

      <div class="actionPanelInfo">
        <div   style="padding: 10px;display: flex;align-items: center ; gap: 7px ">
<!--          <ToggleSwitch v-model="layoutStore.reverseLayout" inputId="reverseLayout" @change="wbUtils.addFakeResizeEffect" style="font-size: 10px" />-->
<!--          <label for="reverseLayout"> {{ t('bottom_up_arrangement') }} </label>-->
<!--          <ToggleSwitch v-model="layoutStore.reverseLayout"  style="font-size: 10px" />-->
<!--          <span >{{ t('bottom_up_arrangement') }}</span>-->
        </div>
        <div   style="padding: 10px;display: flex;align-items: center ; gap: 7px ">
<!--          <ToggleSwitch v-model="layoutStore.topBarInBottom" inputId="topBarInBottom" @change="wbUtils.addFakeResizeEffect" style="font-size: 10px" />-->
<!--          <label for="topBarInBottom"> {{ t('toolbarInBottom') }} </label>-->
          <!--          <ToggleSwitch v-model="layoutStore.reverseLayout"  style="font-size: 10px" />-->
          <!--          <span >{{ t('bottom_up_arrangement') }}</span>-->
        </div>
<!--        <div style="padding: 10px;display: flex;align-items: center ; gap: 7px ">
          <ToggleSwitch v-model="darkness" inputId="darkness" :onchange="toggleDarkness"   style="font-size: 10px" />
          <label for="darkness"> darkness</label>
        </div>-->
        <div style="padding: 10px">
          <div >
            <span>{{ t('meet_title') }} : </span>
            {{ settingStore.meetName }}
          </div>
          <div style="padding-top: 10px" >
            <span>{{ t('meet_id') }} : </span> {{ settingStore.meetID }}
          </div>
        </div>

        <div style="padding: 10px">
          <div >
            <span >{{ t('user_name') }} : </span>
            {{ useUsersStore().me.name }}
          </div>
          <div style="padding-top: 10px" >
            <span  >{{ t('role') }} : </span>
            {{ useUsersStore().me.role === 1 ? t('admin') : t('participant') }}
          </div>
        </div>
<!--        <div class="p-menu-separator" role="separator" data-pc-section="separator" style="margin: 5px"></div>-->
<!--        <div v-ripple @click="onExitClick" style="padding: 10px;display: flex;align-items: center ; cursor: pointer;">-->
<!--          <i class="pi pi-sign-out text-primary" style="font-size: 1rem ; color: primary"></i>-->
<!--          <span style="padding-inline-start: 10px">{{ t('exit') }} </span>-->
<!--        </div>-->

      </div>

    </template>

    <template #submenulabel="{ item }">
      <span class=" font-bold">{{ item.label }}</span>
    </template>
    <template #item="{ item, props }">
      <div style="padding: 10px">
        <a  v-ripple class="flex items-center"   >
          <span :class="item.icon" />
          <span style="padding-inline-start: 10px">{{ item.label }}</span>
        </a>
      </div>

    </template>
    <template #end>

      <div class="p-2">
        <Button   severity="secondary"  fluid  @click="onExitClick"   :label="t('exit')" raised>
          <HugeiconsIcon :icon="LogoutSquare01Icon" :size="20"   :strokeWidth="1.5" class="text-orange-500" />
          <span class="text-orange-500 !text-xs">{{ t('exit') }}</span>
        </Button>
      </div>
    </template>

  </Menu>

</template>
<script setup>
import {ref} from "vue";

import {useLocalStore} from "src/stores/localStore.ts";

import LayoutBtn from "src/room/layout/layoutBtn.vue";
import SelectLang from "src/ui/selectLang.vue";
import FullScreenBtn from "src/room/component/fullScreen/fullScreenBtn.vue";
import ConfigBtn from "src/components/configBtn.vue";
import VolumeBtn from "src/room/component/volumeBtn.vue";
import RaiseHand from "src/room/component/raiseHand/raiseHand.vue";
import {useSettingsStore} from "src/room/settings/settingsStore.js";
import {useControlStore} from "src/room/control/controlStore.js";
import {useUsersStore} from "src/room/users/usersStore.js";
import {useLayoutStore} from "src/room/layout/layoutStore.js";
import {IconLogout01 , IconLogout03 , IconLogout02} from "@iconify-prerendered/vue-hugeicons";
import { HugeiconsIcon } from '@hugeicons/vue'
import {LogoutSquare01Icon, Notification03Icon} from '@hugeicons/core-free-icons'
import IconLogout from "src/assets/icon/iconLogout.vue";
import UserRaction from "src/room/component/userReaction/userRaction.vue";
import {usePrimeLayout} from "stores/usePrimeLayout.js";
//import wbUtils from "src/room/whiteboard/wbUtils.js";
const {

  isDarkMode,

  darkness,
  toggleDarkness
} = usePrimeLayout();
const t= useLocalStore().get
const settingStore = useSettingsStore();
const layoutStore = useLayoutStore();


const menu = ref();
//const items = ref([]);
const items = ref([

  {
    separator: true
  },
  {
    label: '',
    items: [
      {label: 'exit', icon: 'pi pi-plus'},

    ]
  },
]);
const toggle = (event) => {
 // items.value =[];


  menu.value.toggle(event);
};
const onExitClick = function () {
  console.log('exit');
  settingStore.title = t('Logout');
  settingStore.activeTab = 'control';
  settingStore.rDrawer = true;
  useControlStore().endMeetConfirm = false;
  //showing.value = false;
};




</script>


<style scoped>
.actionPanel{
  display: flex;
  justify-content: center;
  align-content: center;
  align-items: center;
  gap: 5px;
}
.actionPanelInfo{
  color: var(--p-button-text-secondary-color);
}
</style>
