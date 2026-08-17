<template>
  <div class="box">
    <div class="boxHeader">
      <span>player</span>
      <pod-menu :pod="pod" :zone="zone"/>
    </div>
    <div class="boxBody !p-1" style="align-items: center">
      <div style="max-width: 100%;width: 500px;margin-top: 10px;height: 35px">
        <SelectButton v-model="tab" :options="options" optionLabel="value" dataKey="value" aria-labelledby="custom"
                      fluid>
          <template #option="slotProps">
            <i :class="slotProps.option.icon"></i>
            <span>{{ slotProps.option.label }}</span>
          </template>
        </SelectButton>
        <div style="padding-top: 20px; ">
          <local-player v-if="tab.value=='local' "/>
          <web-player v-if="tab.value=='web'"/>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import {useUsersStore} from 'src/room/users/usersStore';
import appData from 'src/plugins/appData';
import {useLocalStore} from 'src/stores/localStore';
//import {useSettingsStore} from 'src/room/settings/settingsStore';
import {onMounted, ref, watch} from 'vue';
//import Upload from "src/room/file/upload.vue";
//import List from "src/room/file/list.vue";
import LocalPlayer from "src/room/player/localPlayer.vue";
import WebPlayer from "src/room/player/webPlayer.vue";
import type {PodInstance, PodZone} from "@/room/types/pod.ts";
import PodMenu from "@/room/components/podMenu.vue";

const props = defineProps<{
  pod: PodInstance;
  zone: PodZone;
}>();
console.log(props);
const url = ref(appData.host + '/api/upload')
const us = useUsersStore();
const t = useLocalStore().get;

const tab = ref({icon: 'pi pi-list', value: 'local', label: t('yourDevice')});

const options = ref([
  {icon: 'pi pi-list', value: 'local', label: t('yourDevice')},
  {icon: 'pi pi-cloud-upload', value: 'web', label: t('web')},
]);

onMounted(() => {

})


</script>

<style scoped>

</style>

