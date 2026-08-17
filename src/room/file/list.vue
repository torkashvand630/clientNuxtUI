<script setup lang="ts">
import {useFileStore} from "src/room/file/fileStore.ts";
import appData from "src/plugins/appData.ts";
import {useSettingsStore} from "src/room/settings/settingsStore.ts";
import {useUsersStore} from "src/room/users/usersStore.ts";
import {useLocalStore} from "src/stores/localStore.ts";
import {wbService} from "@/room/simpleWb/wbService.ts";
//import pwaService from "src/room/whiteboard/pwaService.ts";
import ScrollArea from 'primevue/scrollarea';
import ScrollAreaViewport from 'primevue/scrollareaviewport';
import ScrollAreaContent from 'primevue/scrollareacontent';
import ScrollAreaScrollbar from 'primevue/scrollareascrollbar';
import ScrollAreaHandle from 'primevue/scrollareahandle';

const settingsStore =useSettingsStore()
const us = useUsersStore();
const t = useLocalStore().get;

function SelectFile(row : any) {
  if (!row) return;
  console.log(row);
  let id = row.ID;
  wbService.sendSelectPage('1', id);
  //pwaService.sendSelectPage('1', id);
  //if(!id) return;
  // fileService.sendSelectFilePage(id, 0, 'fileSelect')
}
</script>

<template>
<!--  <div class="card" style="max-width: 100%">-->
  <ScrollPanel style="width: 100%; height:100%">
        <DataTable :value="useFileStore().files" sortField="ID" :sortOrder="-1" size="small"    >
          <Column v-if="us.perm.board" header="select">
            <template #body="{ data }">
              <Button size="small" text icon="pi pi-pen-to-square" @click="SelectFile(data)"   rounded></Button>
            </template>
          </Column>
          <Column field="name" header="name" :sortable=true style="width: 100px"></Column>
          <Column field="ID" header="id" :sortable=true style="width: 30px"></Column>
          <Column field="pageCount" header="page"   style="width: 30px"></Column>
          <Column field="ext" header="ext"   style="width: 30px"></Column>
          <Column header="download">
            <template #body="{ data }">
              <Button v-if="data.ID > 0 && data.serverId !== '' " as="a" size="small" text
                      icon="pi pi-download" rounded target="_blank"
                      :href="appData.host +'/fs/' + data.serverId + '/upload/pdf/' + settingsStore.meetID + '/' + data.pid + data.ext"/>
              <Button v-if="data.ID > 0 && data.serverId == '' "  as="a" size="small" text
                      icon="pi pi-download" rounded target="_blank"
                      :href="appData.host + '/upload/pdf/' + settingsStore.meetID + '/' + data.pid + data.ext"/>
              <!--          <a v-if="data.ID > 0 && data.serverId !== '' " target="_blank" :href="appData.host +'/fs/' + data.serverId + '/upload/pdf/' + settingsStore.meetID + '/' + data.pid + data.ext">
                          <i class="pi pi-download" style="font-size: 1rem;color: #3b82f6"></i>
                        </a>
                        <a v-if="data.ID > 0 && data.serverId == '' " target="_blank" :href="appData.host + '/upload/pdf/' + settingsStore.meetID + '/' + data.pid + data.ext">
                          <i class="pi pi-download" style="font-size: 1rem;color: #3b82f6"></i>
                        </a>-->
            </template>
          </Column>
        </DataTable>
  </ScrollPanel>
<!--    <DataTable :value="useFileStore().files" sortField="ID" :sortOrder="-1" size="small" scrollable scrollHeight="90%"  tableStyle="min-width: 300px">
      <Column v-if="us.perm.board" header="select">
        <template #body="{ data }">
          <Button size="small" text icon="pi pi-pen-to-square" @click="SelectFile(data)"   rounded></Button>
        </template>
      </Column>
      <Column field="name" header="name" :sortable=true style="width: 100px"></Column>
      <Column field="ID" header="id" :sortable=true style="width: 30px"></Column>
      <Column field="pageCount" header="page"   style="width: 30px"></Column>
      <Column field="ext" header="ext"   style="width: 30px"></Column>
      <Column header="download">
        <template #body="{ data }">
          <Button v-if="data.ID > 0 && data.serverId !== '' " as="a" size="small" text
                  icon="pi pi-download" rounded target="_blank"
                  :href="appData.host +'/fs/' + data.serverId + '/upload/pdf/' + settingsStore.meetID + '/' + data.pid + data.ext"/>
          <Button v-if="data.ID > 0 && data.serverId == '' "  as="a" size="small" text
                  icon="pi pi-download" rounded target="_blank"
                  :href="appData.host + '/upload/pdf/' + settingsStore.meetID + '/' + data.pid + data.ext"/>


        </template>
      </Column>
    </DataTable>-->
<!--  </div>-->
</template>

<style scoped>

</style>
