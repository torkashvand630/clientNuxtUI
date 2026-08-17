<script setup lang="ts">
import { useUsersStore } from 'src/room/users/usersStore.ts';
import { useLocalStore } from 'src/stores/localStore.ts';
import { useUserManagerStore } from 'src/room/users/userManagerStore.ts';

const managerStore = useUserManagerStore();
const us = useUsersStore();
const t = useLocalStore().get;
</script>

<template>
  <Dialog v-model:visible="managerStore.showPermission" modal :header="t('permissionNotifyHeader')" :style="{ width: '30rem' , maxWidth:'95%' }">
    <div style="gap: 20px;display: flex;flex-direction: column;">

      <div class="permItem">
        <ToggleSwitch disabled v-model="us.perm.audio"  style="font-size: 10px" />
        <span >{{ t('mic') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch disabled v-model="us.perm.video"  style="font-size: 10px" />
        <span >{{ t('camera') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch disabled v-model="us.perm.screen"  style="font-size: 10px" />
        <span >{{ t('desktop_sharing') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch disabled v-model="us.perm.board"  style="font-size: 10px" />
        <span >{{ t('whiteboard') }}</span>
      </div>

      <div class="permItem">
        <ToggleSwitch disabled v-model="us.perm.chat"  style="font-size: 10px" />
        <span >{{ t('chat') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch disabled v-model="us.perm.file"  style="font-size: 10px" />
        <span >{{ t('file_management') }}</span>
      </div>

      <div class="permItem">
        <ToggleSwitch disabled v-model="us.perm.office"  style="font-size: 10px" />
        <span >{{ t('office_file_management') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch disabled v-model="us.perm.player"  style="font-size: 10px" />
        <span >{{ t('mediaPlayer') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch disabled v-model="us.perm.diagram"  style="font-size: 10px" />
        <span >{{ t('diagram') }}</span>
      </div>
    </div>


    <div class="flex justify-end gap-2">
      <Button type="button" label="OK" severity="secondary" @click="managerStore.showPermission = false"></Button>

    </div>
  </Dialog>
</template>

<style scoped>
.permItem{
  display: flex;
  gap: 10px ;
}

</style>
