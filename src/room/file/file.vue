<template>
  <div  class="box">
    <div class="boxHeader">
      <span>file</span>
      <pod-menu :pod="pod" :zone="zone" />
    </div>
    <div class="boxBody !p-1" style="align-items: center">
      <div style="max-width: 100%;width: 600px;margin-top: 10px;height: 35px">
        <SelectButton v-model="tab" :options="options" optionLabel="value" dataKey="value" aria-labelledby="custom" fluid >
          <template #option="slotProps">
            <i :class="slotProps.option.icon"></i>
            <span  >{{ slotProps.option.label }}</span>
          </template>
        </SelectButton>
      </div>
      <div style="max-width: 100%;width: 600px;margin-top: 20px;overflow: hidden ">
        <upload v-if="fileStore.tab.value=='upload' && us.perm.file" />
        <list v-if="fileStore.tab.value=='list'" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import {useFileStore} from 'src/room/file/fileStore';
import {useUsersStore} from 'src/room/users/usersStore';
import appData from 'src/plugins/appData';
import {useLocalStore} from 'src/stores/localStore';
import {useSettingsStore} from 'src/room/settings/settingsStore';
import {onMounted, ref, watch} from 'vue';
import Upload from "src/room/file/upload.vue";
import List from "src/room/file/list.vue";
import type {PodInstance, PodZone} from "@/room/types/pod.ts";
import IconArrow from "@/assets/icon/iconArrow.vue";
import {useLayoutMStore} from "@/room/stores/layout.store.ts";
import PodMenu from "@/room/components/podMenu.vue";
const layout = useLayoutMStore();
const props = defineProps<{
  pod: PodInstance;
  zone: PodZone;
}>();
console.log(props);
const url = ref(appData.host + '/api/upload')
const us = useUsersStore();
const t = useLocalStore().get;
const fileStore=useFileStore()
const tab=ref({ icon: 'pi pi-list', value: 'list', label: t('fileList') });

const options = ref([
  { icon: 'pi pi-list', value: 'list', label: t('fileList') },
  { icon: 'pi pi-cloud-upload', value: 'upload', label: t('upload') },
]);

onMounted(()=>{
  const setStore=useSettingsStore()
  tab.value=fileStore.tab
})
watch(fileStore.tab, (newValue, oldValue) => {
  tab.value=newValue
});
watch(tab, (newValue, oldValue) => {
  console.log(newValue);
  console.log(oldValue);
  if(!newValue){
    tab.value=oldValue;
    return
  }
  fileStore.tab.value=newValue.value
});
function onRejected(rejectedEntries: any) {
  // Notify plugin needs to be installed
  // https://v2.quasar.dev/quasar-plugins/notify#Installation
  // $q.notify({
  //     type: 'negative',
  //     message: 'max file size or file type error'
  // })
}
</script>

<style scoped>

</style>
