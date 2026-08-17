<template>
  <div class="p-2 rtcConfigBox">

    <div class="rtcConfigItem">
      <label>video Codec</label>
      <Select v-model="rtcStore.codecValue" :options="rtcStore.codecOption"   placeholder="codecOption"
              class="w-full md:w-56"/>
    </div>
    <div class="rtcConfigItem">
      <label>video Presets</label>
      <Select v-model="rtcStore.videoPresetsValue" :options="rtcStore.videoPresets" optionLabel="label"
              placeholder="videoPresets" class="w-full md:w-56"/>
    </div>
    <div class="rtcConfigItem">
      <label>frameRate</label>
      <Select v-model="rtcStore.frameRateValue" :options="frameRateOption" placeholder="frameRateOption"
              class="w-full md:w-56"/>
    </div>
    <div class="rtcConfigItem">
      <label>screen share Presets</label>
      <Select v-model="rtcStore.screenPresetsValue" :options="rtcStore.screenPresets" optionLabel="label"
              placeholder="screenPresets" class="w-full md:w-56"/>
    </div>
    <div class="rtcConfigItem">
      <label>screen frameRate</label>
      <Select v-model="rtcStore.screenFrameRateValue" :options="screenFrameRateOption"
              placeholder="screenFrameRateOption" class="w-full md:w-56"/>
    </div>
    <Button   severity="secondary" icon="pi pi-send"  fluid  @click="reconnect" :label="t('save')" raised   />
  </div>
</template>
<script setup lang="ts">

import {onMounted, ref} from 'vue';
//import appActions from "src/room/webrtc/webrtpClient";
import {useLocalStore} from 'src/stores/localStore';
import {settings} from 'src/room/webrtc/settings';
import {useUsersStore} from 'src/room/users/usersStore';
import {useRtcStore} from 'src/room/webrtc/rtcStore';
import {rtcRoom} from 'src/room/webrtc/rtcRoom';
//import {sleep} from 'src/room/professionalWhiteboard/util';
import appData from 'src/plugins/appData';

const us = useUsersStore();
const rtcStore = useRtcStore()
const t = useLocalStore().get;
const frameRateOption = ref([5, 8, 10, 13, 15, 17, 20, 25])
const screenFrameRateOption = ref([3, 5, 7, 10, 13, 15, 20, 25])

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const submitting = ref(false)

async function reconnect() {
  submitting.value = true
  rtcRoom.disconnectRoom()
  await sleep(1000)
  await rtcRoom.connectWebrtc()
  await sleep(1000)
  submitting.value = false
}

const selectedCity = ref();
const cities = ref([
  {name: 'New York', code: 'NY'},
  {name: 'Rome', code: 'RM'},
  {name: 'London', code: 'LDN'},
  {name: 'Istanbul', code: 'IST'},
  {name: 'Paris', code: 'PRS'}
]);
onMounted(() => {
  console.log('device');
  settings.addCodec()
  // for (let i=5 ; i<31 ;i++){
  //   frameRateOption.value.push(i)
  // }

});
</script>


<style scoped>
.rtcConfigItem {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 20px;
}
</style>
