<template>
  <div style="display: flex;gap: 18px;padding: 12px;flex-direction: column">
    <p>{{ t('logout_message') }}</p>

    <Button   severity="secondary" size="small" rounded icon="pi pi-sign-out" :label="t('leave_meet')" @click="control.logoutBtnClick"   />
    <div v-if="useUsersStore().me.role && appData.config.demo_meet_id != appData.meet.ID" style="display: flex; flex-direction: column;gap: 14px; margin-top: 15px">
      <p>{{ t('end_meet_message') }}</p>

      <Button   size="small" severity="secondary"    :label="t('end_meet')" @click="control.endMeetBtnClick"   />
      <div v-if="controlStore.endMeetConfirm" style="display: flex; flex-direction: column;gap: 24px; margin-top: 15px">

        <Message severity="error">{{ t('end_meet_prompt') }}</Message>
        <p>{{ t('end_meet_prompt2') }}</p>

        <Button  severity="warn"   size="small"  :label="t('I_am_sure')" @click="control.endMeetConfirmBtnClick()"   />
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import control from 'src/room/control/control';
import { onMounted } from 'vue';
import { useControlStore } from 'src/room/control/controlStore';
import { useUsersStore } from 'src/room/users/usersStore';
import appData from 'src/plugins/appData';
const controlStore = useControlStore();
import { useLocalStore } from 'src/stores/localStore';
const t = useLocalStore().get;
onMounted(() => {
  controlStore.endMeetConfirm = false;
});
</script>

<style scoped></style>
