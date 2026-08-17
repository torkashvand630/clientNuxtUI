<template>
  <div>
    <div  v-if="useJoinStore().connectionState.rtcConnected " class="topbar-brand">

      <Button v-if="us.perm.video" text :severity="rtcStore.activeLocalCamera ? '' : 'secondary' "
              :style="(rtcStore.tmpDisableCamera ? 'pointer-events:none;' : 'pointer-events:all;') + 'padding: 4px' "    @click="cameraClick"   >
        <icon-camera />
      </Button>

<!--      <Button v-if="us.perm.video" text :severity="rtcStore.activeLocalCamera ? '' : 'secondary' "-->
<!--              style="padding: 4px"  icon="IconMicOff02"  @click="cameraClick"   >-->
<!--        <IconVideo02 style="color: #3b82f6;width: 24px;height: 24px" />-->
<!--      </Button>-->

      <div  >
        <Button text   severity="secondary"  @click="MenuToggle" style="padding: 5px"  >
          <icon-arrow />
        </Button>
        <Menu ref="rtcMenu" id="overlay_menu" :model="items" :popup="true" style="margin-top: .6rem" :class="'BottomBarMenu_'+ ls.topBarInBottom" >
          <template #end>

            <div class="p-menu-separator"    style="display: flex; padding: 10px 10px;">
              <ToggleSwitch v-model="rtcStore.hideAudioOnlyItem"
                            @change="hideAudioOnlyItemClick"  style="font-size: 12px" >
                <template #handle="{ checked }">
                  <i :class="['!text-xs pi', { 'pi-check': checked, 'pi-times': !checked }]" />
                </template>
              </ToggleSwitch>
              <span style="padding-inline-start: 10px;margin-bottom: 10px" >Hide participants with no video</span>
            </div>
            <div v-if="appData.config.AllowWebrtcConfig" class="p-2">
              <Button   severity="secondary" icon="pi pi-sliders-h"  fluid  @click="settingsClick" :label="t('settings')" raised class="!text-xs" />

            </div>

          </template>
        </Menu>
      </div>
      <Button v-if="us.perm.audio" text :severity="rtcStore.activeLocalMic ? '' : 'secondary' "
              @click="micClick" aria-haspopup="true" class="!px-1.5"
              :style="(rtcStore.tmpDisableMic ? 'pointer-events:none;' : 'pointer-events:all;') + '' " >
        <icon-mic/>
      </Button>
      <Button v-if="us.perm.screen && appData.screenShareSupport" text
              :severity="rtcStore.screenSenderId==us.me.id ? '' : 'secondary' "
              v-tooltip.bottom="{ value: t('desktop_sharing') }"
              @click="screenShareClick" :style="(rtcStore.tmpDisableScreen ? 'pointer-events:none;' : 'pointer-events:all;') + 'padding: 4px' " >
        <icon-screen/>
      </Button>
    </div>
    <div v-else>
      <Button loading  text severity="danger" raised >
        {{ t('connecting') }}
        <i class="pi pi-spin pi-spinner-dotted" style="font-size: 1rem"></i>

      </Button>
    </div>
  </div>

</template>

<script setup lang="ts">
import { useRtcStore } from 'src/room/webrtc/rtcStore';
import { useUsersStore } from 'src/room/users/usersStore';
import { useSettingsStore } from 'src/room/settings/settingsStore';
import {onMounted, onUnmounted, ref} from 'vue';
import { useLocalStore } from 'src/stores/localStore';
import { useRtcToolbarStore } from 'src/room/webrtc/rtcToolbarStore.ts';
import { settings } from './settings.ts';
import { rtcRoom } from 'src/room/webrtc/rtcRoom';
import chatService from "src/room/chat/chatService.ts";
import appData from "src/plugins/appData.ts";

import IconScreen from "src/assets/icon/iconScreen.vue";
import IconCamera from "src/assets/icon/iconCamera.vue";
import IconArrow from "src/assets/icon/iconArrow.vue";
import IconMic from "src/assets/icon/iconMic.vue";

import {IconMic02,IconMic01 , IconMicOff02 ,IconVideo02 } from "@iconify-prerendered/vue-hugeicons";
import {useJoinStore} from "src/room/join/joinStore.ts";
import {useLayoutStore} from "src/room/layout/layoutStore.ts";
import {LogoutSquare01Icon} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/vue";

const rtcStore = useRtcStore();
const t = useLocalStore().get;
const us = useUsersStore();
const rtcTool = useRtcToolbarStore();
const rtcMenu = ref();
const items = ref();
const ls=useLayoutStore()
async function MenuToggle(event:Event) {
  rtcMenu.value.toggle(event);
  await settings.handleDevicesChanged().then();
  items.value=[]
  if(rtcTool.videoInputs.length>0){
    let m= {
      label:  t('camera'),
      items: []
    }
    rtcTool.videoInputs.forEach((a) => {
      let c ={
        label: a.label ,
        icon: rtcTool.videoInputSelected==a.deviceId ? 'pi pi-check' : '' ,
        // class: rtcTool.videoInputSelected==a.deviceId ? 'dddd' : '',
        command: () => {
          rtcTool.videoInputSelected=a.deviceId
          deviceInputSelected(a.kind, a.deviceId)
        }
      }
      // @ts-ignore
      m.items.push(c);
    })
    // @ts-ignore
    items.value.push(m)
    // @ts-ignore
    items.value.push({ separator: true  },)
  }
  if(rtcTool.audioInputs.length>0){
    let m= {
      label:  t('mic'),
      items: []
    }
    rtcTool.audioInputs.forEach((a) => {
      let c ={
        label: a.label ,
        icon: rtcTool.audioInputSelected==a.deviceId ? 'pi pi-check' : '' ,
        // class: rtcTool.videoInputSelected==a.deviceId ? 'dddd' : '',
        command: () => {
          rtcTool.audioInputSelected=a.deviceId
          deviceInputSelected(a.kind, a.deviceId)
        }
      }
      // @ts-ignore
      m.items.push(c);

    })

    // @ts-ignore
    items.value.push(m)
  }

}



function hideAudioOnlyItemClick(){
  rtcStore.getVideoSize
}

function micClick() {
  console.log('mic');
  rtcRoom.toggleAudio();
}

function cameraClick() {
  console.log('camera');
  rtcRoom.toggleVideo();
}

async function deviceInputSelected(kind: string, deviceId: string) {
  console.log('deviceInputSelected', deviceId);
  if (rtcRoom.room) {

    await rtcRoom.room.switchActiveDevice(kind as MediaDeviceKind, deviceId, true);
    //await rtcRoom.toggleVideo()
  }
}

function screenShareClick() {
  console.log('screen share');
  rtcRoom.shareScreen();
}

async function videoDropDownClick() {
  await settings.handleDevicesChanged();
  (async () => {

  })();
}

function settingsClick() {
  useSettingsStore().title = '';
  useSettingsStore().activeTab = 'rtcConfig';
  useSettingsStore().rDrawer = true;
  //settings.handleDevicesChanged();

  // appActions.handleDevicesSettingChanged()
}

onMounted(() => {


});
</script>

<style scoped>
.pi-spin {
  animation-delay: -1ms;
  animation-duration: 2s!important;
  animation-iteration-count: 2000!important;
  transition-delay: 0s;
  transition-duration: 0s;
}
</style>
