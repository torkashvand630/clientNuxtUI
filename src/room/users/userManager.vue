<template>
  <div style="padding: 0 12px">
    <div  v-if="managerStore.permissionModel.type == 'user'" class="card flex justify-center " style="margin-bottom: 15px">
      <SelectButton v-model="tab" :options="options" optionLabel="value" dataKey="value" aria-labelledby="custom" fluid >
        <template #option="slotProps">
          <i :class="slotProps.option.icon"></i>
          <span  >{{ slotProps.option.label }}</span>
        </template>
      </SelectButton>
    </div>
    <div v-if="managerStore.tab.value=='permissions' " class="permList" style="gap: 20px;display: flex;flex-direction: column;">

      <div class="permItem">
        <ToggleSwitch v-model="managerStore.permissionModel.per.audio"  style="font-size: 10px" />
        <span >{{ t('mic') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch v-model="managerStore.permissionModel.per.video"  style="font-size: 10px" />
        <span >{{ t('camera') }}</span>
      </div>

      <div class="permItem">
        <ToggleSwitch v-model="managerStore.permissionModel.per.screen"  style="font-size: 10px" />
        <span >{{ t('desktop_sharing') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch v-model="managerStore.permissionModel.per.board"  style="font-size: 10px" />
        <span >{{ t('whiteboard') }}</span>
      </div>

      <div class="permItem">
        <ToggleSwitch v-model="managerStore.permissionModel.per.chat"  style="font-size: 10px" />
        <span >{{ t('chat') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch v-model="managerStore.permissionModel.per.file"  style="font-size: 10px" />
        <span >{{ t('file_management') }}</span>
      </div>

      <div class="permItem">
        <ToggleSwitch v-model="managerStore.permissionModel.per.office"  style="font-size: 10px" />
        <span >{{ t('office_file_management') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch v-model="managerStore.permissionModel.per.player"  style="font-size: 10px" />
        <span >{{ t('mediaPlayer') }}</span>
      </div>
      <div class="permItem">
        <ToggleSwitch v-model="managerStore.permissionModel.per.diagram"  style="font-size: 10px" />
        <span >{{ t('diagram') }}</span>
      </div>

      <div class="card flex justify-center " style="justify-content: center;display: flex">
        <Button severity="secondary" raised size="small"   type="button" :label="t('send')" icon="pi pi-send" :loading="submitting" @click="permissionSave" />

      </div>

    </div>

    <div v-if="managerStore.tab.value=='userManagement' " style="padding: 25px" >
      <div >
        <div   style="padding: 10px;display: flex;align-items: center ; gap: 7px ">
        <ToggleSwitch v-model="changRole" inputId="changRole"  style="font-size: 10px" />
        <label for="changRole"> {{ managerStore.permissionModel.currentUserRole ?  t('changUserRoleToParticipant') : t('changUserRoleToAdmin')  }} </label>
        </div>
        <div  v-if="changRole" class="card flex justify-center " style="justify-content: center;display: flex; margin-top: 20px" >
          <Button severity="secondary" raised size="small"   type="button" :label="t('send')" icon="pi pi-send" :loading="submitting" @click="sendChangRole" />
        </div>

      </div>
      <divider />
      <div   style="padding: 10px;display: flex;align-items: center ; gap: 7px ">
        <ToggleSwitch v-model="managerStore.blockUserToggleBtn" inputId="blockUser"  style="font-size: 10px" />
        <label for="blockUser"> {{ t('blockUserToggleBtn') }} </label>
      </div>

      <div v-if="managerStore.blockUserToggleBtn" class="card flex justify-center " style="justify-content: center;display: flex; margin-top: 20px">
        <Button severity="secondary" raised size="small"   type="button" :label="t('send')" icon="pi pi-send" :loading="submitting" @click="blockUserSave" />

      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import { useUsersStore } from 'src/room/users/usersStore';
import { useLocalStore } from 'src/stores/localStore';
import { useUserManagerStore } from 'src/room/users/userManagerStore';
import PermissionService from 'src/room/users/permissionService';
import permissionService from 'src/room/users/permissionService';
import {onMounted, ref, watch} from 'vue';
// import {useChatStore} from 'src/room/chat/chatStore.ts';
// import chatService from 'src/room/chat/chatService.ts';
//import { symRoundedRemoveModerator, symRoundedSend, symRoundedToc } from '@quasar/extras/material-symbols-rounded';

const us = useUsersStore();
const t = useLocalStore().get;
const managerStore = useUserManagerStore();
const tab=ref({ icon: 'pi pi-sliders-h', value: 'permissions', label: t('permissions') });
const changRole = ref(false)
//const chatStore = useChatStore();
const submitting = ref(false);
const options = ref([
  { icon: 'pi pi-sliders-h', value: 'permissions', label: t('permissions') },
  { icon: 'pi pi-ban', value: 'userManagement', label: t('userManagement') },

]);

function sendChangRole() {
  submitting.value = true;
  setTimeout(() => {
    submitting.value = false;
  }, 1500);
  console.log('send changRole');
  permissionService.sendChangRole()
}

function permissionSave() {
  submitting.value = true;
  setTimeout(() => {
    submitting.value = false;
  }, 1500);
  // let perm = Object.assign(new Permissions(), permissionModel.per)
  // console.log("perm")
  //if(managerStore.permissionModel.per)
  PermissionService.sendPermission();
}

function blockUserSave() {
  if (managerStore.blockUserToggleBtn){
    submitting.value = true;
    setTimeout(() => {
      submitting.value = false;
    }, 1500);
    permissionService.sendBlockUser(managerStore.permissionModel.userID);
  }

}
onMounted(()=>{
  tab.value=managerStore.tab
})
watch(managerStore.tab, (newValue, oldValue) => {
  tab.value=newValue
});
watch(tab, (newValue, oldValue) => {
  console.log(newValue);
  console.log(oldValue);
  if(!newValue){
    tab.value=oldValue;
    return
  }
  managerStore.tab.value=newValue.value
});
</script>

<style scoped>
.permItem{
  display: flex;
  gap: 10px ;

}

</style>
