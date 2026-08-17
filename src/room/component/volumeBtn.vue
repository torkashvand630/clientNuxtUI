<template>

  <Button text severity="secondary"  :icon="rtcStore.muted ?  'pi pi-volume-off ' : 'pi pi-volume-up' "
          @click="mutedToggle" aria-haspopup="true" class="!w-8"  >
    <icon-volume-off v-if="rtcStore.muted" />
    <icon-volume v-else />

  </Button>
</template>

<script setup lang="ts">
import { useRtcStore } from 'src/room/webrtc/rtcStore.ts';

import IconVolume from "src/assets/icon/iconVolume.vue";
import IconVolumeOff from "src/assets/icon/iconVolumeOff.vue";

const rtcStore = useRtcStore();

function mutedToggle(){
  rtcStore.muted = !rtcStore.muted
}
</script>

<style scoped>

</style>
