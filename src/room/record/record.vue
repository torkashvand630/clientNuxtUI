<template>
    <div v-if="store.model.IsActive" style="margin: 15px">
        <h6 style="margin: 20px;font-size: 18px">{{ t('currentlyRecording') }}</h6>

      <Button   :disabled="btnDisable" size="small"    class="w-full"  @click="stopRecord"
                :label="t('stopRecording')">
        <i v-if="submitting" class="pi pi-spin pi-spinner" style="font-size: 1rem"></i>
      </Button>
        <div v-if="sendMessage!=''" style="padding-top: 15px" >
            {{sendMessage}}
        </div>
    </div>
    <div v-else style="margin: 15px">

        <div class="card flex justify-center">
          <div class="flex flex-wrap gap-4">
            <div class="flex items-center gap-2">
              <RadioButton v-model="selected" inputId="ingredient1" name="pizza" value="record" />
              <label for="ingredient1">{{t('record')}}</label>
            </div>
            <div class="flex items-center gap-2">
              <RadioButton v-model="selected" inputId="ingredient2" name="pizza" value="stream" />
              <label for="ingredient2">{{t('stream')}}</label>
            </div>
            <div class="flex items-center gap-2">
              <RadioButton v-model="selected" inputId="ingredient3" name="pizza" value="both" />
              <label for="ingredient3">{{t('recordAndStream')}}</label>
            </div>

          </div>
        </div>

        <div v-if="selected!='record'" style="margin-top: 10px">
          <label  >{{ t('enterStreamUrl') }}</label>
          <InputText type="text" v-model="store.tmpStreamUrl" size="small" fluid />
        </div>
        <div style="margin-top: 25px">

          <Button   :disabled="btnDisable" size="small" severity="secondary"   class="w-full"  @click="sendForm"
                    :label="t('startRecording')">
            <i v-if="submitting" class="pi pi-spin pi-spinner" style="font-size: 1rem"></i>
          </Button>
            <div v-if="sendMessage!=''" style="padding-top: 15px" >
                {{sendMessage}}
            </div>
        </div>
    </div>
</template>


<script setup lang="ts">
import {ref} from "vue";
import { useLocalStore } from 'src/stores/localStore';
import {useRecordStore} from "src/room/record/recordStore.ts";
import {useUsersStore} from "src/room/users/usersStore.ts";
// import type {MessageRequest} from "src/model/messaging_pb.ts";
// import hub from "src/room/plugins/hub.ts";
import type {RecorderRequest} from "src/model/recorder_pb.ts";
import {useSettingsStore} from "src/room/settings/settingsStore.ts";
import signalHelper from "src/room/plugins/signalHelper.ts";

const submitting = ref(false);
const btnDisable = ref(false);
const store = useRecordStore()
const t = useLocalStore().get;
const selected = ref('record')
const sendMessage=ref("")


function stopRecord() {
    if(useUsersStore().me.role==0) return
    if(btnDisable.value) return;
    btnDisable.value=true
    setTimeout(() => {
        btnDisable.value = false;
    }, 15000);


    submitting.value = true;
    setTimeout(() => {
        submitting.value = false;
    }, 4000);
    setTimeout(() => {
        sendMessage.value=t("recordSendMessage")
    }, 1000);

    setTimeout(() => {
        sendMessage.value = "";
        useSettingsStore().rDrawer = false;
    }, 6000);

    const c= {} as RecorderRequest
    c.Action='stop'

  signalHelper.sendMessage("RecorderRequest" , c)
    // const messQ = {} as MessageRequest;
    // messQ.message.case = 'RecorderRequest';
    // messQ.message.value = req;
    // console.log(messQ);
    // hub.send(messQ);

}
function sendForm() {
    if(useUsersStore().me.role==0) return
    if(btnDisable.value) return;
    console.log(selected.value)



    let type=selected.value
    if(type!='record'){
        if(store.tmpStreamUrl.trim()=='') return;
    }
    btnDisable.value=true
    setTimeout(() => {
        btnDisable.value = false;
    }, 15000);
    submitting.value = true;
    setTimeout(() => {
        submitting.value = false;
    }, 1500);
    setTimeout(() => {
        sendMessage.value=t("recordSendMessage")
    }, 1000);
    setTimeout(() => {
        sendMessage.value = "";
        useSettingsStore().rDrawer = false;
    }, 6000);

    const req= {} as RecorderRequest
    req.Action='start'
    req.RtmpUrl=store.tmpStreamUrl.trim()
    req.Type=type
    signalHelper.sendMessage("RecorderRequest" , req)
    // const messQ = {} as MessageRequest;
    // messQ.message.case = 'RecorderRequest';
    // messQ.message.value = req;
    // console.log(messQ);
    // hub.send(messQ);
}
</script>

<style>
.q-radio__label {
    padding-right: 10px;
}
</style>
