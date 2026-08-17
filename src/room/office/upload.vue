<template>
  <div class="card">

    <div class="fileUploaddescription">
      <p>{{ t('office_upload_allow_file') }}</p>

      <p></p>
      <p>Word File : DOCX , DOC , DOT , ODT , FODT , RTF , TXT</p>
      <p>PowerPoint : PPTX , PPT , PPS , POT , ODP , FODP</p>
      <p>Excel : XLSX , ODS , FODS</p>
      <p>pdf : PDF</p>
      <p></p>
    </div>
    <FileUpload name="file" :url="url" @upload="onAdvancedUpload($event)" :multiple="false"
                @before-send="beforeSend"
                accept=".PDF, .DOCX, .DOC, .DOT, .ODT, .FODT, .RTF, .TXT, .PPTX, .PPT, .PPS, .POT, .ODP, .FODP, .XLSX, .ODS, .FODS"
                :maxFileSize="useSettingsStore().clientConfig.maxOfficeUploadFileSize * 1024 * 1024">
      <template #empty>
        <span>Drag and drop files to here to upload.</span>
      </template>
    </FileUpload>
  </div>
</template>
<script setup lang="ts">
import {useUsersStore} from 'src/room/users/usersStore';
import appData from 'src/plugins/appData';
import {useLocalStore} from 'src/stores/localStore';
import {useSettingsStore} from 'src/room/settings/settingsStore';
import { onMounted, ref } from 'vue';

const url = ref(appData.host + '/api/uploadOffice')
const us = useUsersStore();
const t = useLocalStore().get;

let accepted=".jpg, .pdf, .png, .jpeg "

import { useToast } from "primevue/usetoast";
const toast = useToast();

function beforeSend(event: any) {
  console.log(event);
  let xhr=event.xhr;
  xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
  let formData=event.formData;
  formData.append('meetid',useSettingsStore().meetID.toString());
  formData.append('from',useUsersStore().me.id);
  console.log(formData);
  console.log(xhr);
}

const onAdvancedUpload = (event: Event) => {
  toast.add({ severity: 'info', summary: 'Success', detail: 'Office File Uploaded', life: 3000 });
};

function uploaded() {
  // $q.notify({
  //     type: 'positive',
  //     message: 'upload completed'
  // })
}
onMounted(()=>{
  const setStore=useSettingsStore()

  if(setStore.clientConfig.ExternalOfficeFileServer){
    //url.value=setStore.clientConfig.ExternalFileServerUrl+'/api/uploadOffice';
    url.value=appData.host + '/fs/api/uploadOffice';
  }
  console.log(url.value)
})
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
