<template>
  <div class="card">

    <p>{{ t('upload_allow_file') }} </p>
    <p>{{accepted}}</p>
    <FileUpload name="file" :url="url" @upload="onAdvancedUpload($event)" :multiple="false"
                @before-upload="beforeUpload"
                @before-send="beforeSend"
                :accept="accepted" :maxFileSize="useSettingsStore().clientConfig.maxUploadFileSize * 1024 * 1024">
      <template #empty>
        <span>Drag and drop files to here to upload.</span>
      </template>
    </FileUpload>
  </div>
</template>
<script setup lang="ts">
//import {useFileStore} from 'src/room/file/fileStore';
import {useUsersStore} from 'src/room/users/usersStore';
import appData from 'src/plugins/appData';
import {useLocalStore} from 'src/stores/localStore';
import {useSettingsStore} from 'src/room/settings/settingsStore';
import { onMounted, ref } from 'vue';
import { useToast } from "primevue/usetoast";

const url = ref(appData.host + '/api/upload')
const us = useUsersStore();
const t = useLocalStore().get;
let accepted=".jpg, .pdf, .png, .jpeg "
const toast = useToast();

function beforeUpload(event: any) {
  // console.log(event);
  // let xhr=event.xhr;
  // xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
  // console.log(xhr);
}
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
  toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
};

function uploaded() {
  // $q.notify({
  //     type: 'positive',
  //     message: 'upload completed'
  // })
}
onMounted(()=>{
  const setStore=useSettingsStore()
  if(setStore.clientConfig.OfficeToPdfConvert){
    accepted=accepted+ ", .docx, .doc, .odt, .txt, .rtf, .xml, .xlsx, .xls, .ods, .csv, .pptx, .ppt, .odp, .vsd, .odg, .html"
  }
  if(setStore.clientConfig.ExternalFileServer){
    url.value=setStore.clientConfig.ExternalFileServerUrl+'/api/upload';
    url.value= appData.host+ '/fs/api/upload';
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
