<script setup lang="ts">
//import {useFileStore} from "src/room/file/fileStore.ts";
import appData from "src/plugins/appData.ts";
import {useSettingsStore} from "src/room/settings/settingsStore.ts";
import {useUsersStore} from "src/room/users/usersStore.ts";
import {useLocalStore} from "src/stores/localStore.ts";
import {useOfficeFileStore} from "src/room/office/officeFileStore.ts";
import officeFileService from "src/room/office/fileService.ts";

const settingsStore =useSettingsStore()
const us = useUsersStore();
const t = useLocalStore().get;
const fileStore=useOfficeFileStore()
function SelectFile(row : any, officeType : string) {
  if (!row) return;
  console.log(row);

  let id = row.id;
  let name = id + row.ext;
  //if(!id) return;
  officeFileService.sendSelectFile(id, name, officeType);
}
</script>

<template>
  <ScrollPanel style="width: 100%; height:100%">
    <DataTable :value="fileStore.files" sortField="id" :sortOrder="-1" size="small"  >
      <Column v-if="us.perm.office && fileStore.officeFileDto.enable" header="libre">
        <template #body="{ data }">
          <Button size="small" text icon="pi pi-pen-to-square" @click="SelectFile(data , 'libre')"   rounded></Button>
        </template>
      </Column>
      <Column v-if="us.perm.office && fileStore.officeFileDto.OnlyOfficeEnable" header="only">
        <template #body="{ data }">
          <Button size="small" text icon="pi pi-file-check" @click="SelectFile(data, 'only')"   rounded></Button>
        </template>
      </Column>
      <Column field="name" header="name" :sortable=true style="width: 100px"></Column>
      <Column field="id" header="id" :sortable=true style="width: 30px"></Column>
      <Column field="ext" header="ext"   style="width: 30px"></Column>
      <Column header="download">
        <template #body="{ data }">
          <a v-if="data.serverId === '' " target="_blank" :href="appData.host + '/upload/office/'  + data.id + data.ext">
            <i class="pi pi-download" style="font-size: 1rem"></i>
          </a>
          <a v-else target="_blank" :href="appData.host + '/fs/' + data.serverId + '/upload/office/' + data.id + data.ext">
            <i class="pi pi-download" style="font-size: 1rem"></i>
          </a>

        </template>
      </Column>
    </DataTable>
  </ScrollPanel>
</template>

<style scoped>

</style>
