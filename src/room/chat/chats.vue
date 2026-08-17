<template>
  <div ref="myRef" class="box" >


    <input-form :pod="pod" :zone="zone" />
    <div class="boxBody" style="padding: 5px 0">

      <ScrollPanel style="width: 100%; height:100%">
        <div v-if="chatStore.isPrivate">
          <Button  severity="secondary" raised size="small"  type="button" :label="t('returnToPublicChat')"
                   @click="chatService.switchPrivateOrPublic(false )" />

        </div>
        <div class="chatList">
          <template v-for="[a, item] in chatStore.getActiveChats" :key="item.ID">
            <chat-item v-if="chatStore.pinChatId != a" :item="item" />
          </template>
          <chat-item v-if="chatStore.pinChat && !chatStore.isPrivate " :item="chatStore.pinChat" />
        </div>
        <ScrollTop target="parent" :threshold="100" icon="pi pi-arrow-up" :buttonProps="{ severity: '', raised: true, rounded: true }" />
      </ScrollPanel>
    </div>
  </div>
</template>
<script setup lang="ts">
import chatService from 'src/room/chat/chatService';
import { useChatStore } from 'src/room/chat/chatStore';
import { useLocalStore } from 'src/stores/localStore';
import { onMounted, onUnmounted  , ref } from 'vue';
import { useUsersStore } from 'src/room/users/usersStore';
//import { useQuasar, type VueStyleProp } from 'quasar';
//import ChatAction from 'src/room/chat/chatAction.vue';
//import UserMenu from 'src/room/users/userMenu.vue';
//import { symRoundedMoreHoriz, symRoundedSend } from '@quasar/extras/material-symbols-rounded';
//import userManager from 'src/room/users/userManager.ts';
import ChatItem from 'src/room/chat/chatItem.vue';
//import {Participant} from "src/model/model_pb.ts";
import ChatDropDown from "src/room/chat/chatDropDown.vue";
import InputForm from "src/room/chat/inputForm.vue";
import type {PodInstance, PodZone} from "@/room/types/pod.ts";
import {useLayoutMStore} from "@/room/stores/layout.store.ts";
const layout = useLayoutMStore();
const props = defineProps<{
  pod: PodInstance;
  zone: PodZone;
}>();
console.log(props);
const t = useLocalStore().get;
const myRef = ref();
const chatStore = useChatStore();
const us = useUsersStore();
const submitting = ref(false);
const menu = ref();
const items = ref([
  {
    label: 'Options',
    items: [
      {
        label: 'Refresh',
        icon: 'pi pi-refresh'
      },
      {
        label: 'Export',
        icon: 'pi pi-upload'
      }
    ]
  }
]);
async function MenuToggle(event:Event) {
  menu.value.toggle(event);
}



onMounted(() => {
  //chatStore.setScrollAreaRef(scrollAreaRef.value);

});


onUnmounted(() => {
  console.log("unmounted chat panel");
});


</script>



<style >
.chatList{
  display: flex;
  flex-direction: column-reverse;


}



.chatPinItem .chat {
  /*background-color: var(--p-surface-400) !important;*/
  width: 100%;
  margin: 0!important;
}

/*.p-dark .chatPinItem .chat {
  background-color: var(--p-surface-950) !important;

}

.p-dark.darkness .chatPinItem .chat {
  background-color: black !important;
}*/

.p-dark .chat {
  background-color: var(--p-surface-700) !important;
  color: #ffffff;
}
.p-dark.darkness .chat {
  background-color: var(--p-surface-800) !important;
}
.p-dark.darkness .p-drawer  .chat {
  background-color: var(--p-surface-800) !important;
}
/*.p-dark .chatItem{
  border-bottom: 1px solid var(--p-surface-900);
}*/
/*.p-dark.darkness .chatItem{
  border-bottom: 1px solid var(--p-surface-950);
}*/
.myChatItem {
  direction: rtl !important;
}

html[dir='rtl'] .myChatItem {
  direction: ltr !important;
}
.chatItem {
  padding: 7px 0;
  margin: 0 7px;
/*  border-bottom: 1px solid var(--p-surface-200);*/
}
.chatPinItem{
  margin: 0;

}
.chat {
  padding: 5px;
  padding-inline-start: 5px;
  padding-inline-end: 12px;
  border-radius: 5px;
  background-color: var(--p-surface-100);
  width: fit-content;

}

.chatReply {
  padding: 7px;
  border-radius: 4px;
  margin-bottom: 8px;
  border: 1px solid #4d4848;
}

.chatUserName {
  font-weight: normal;
  padding-inline-end: 4px;
  opacity: 0.7;
  cursor: pointer;
  padding-top: 3px;
}
html[dir='rtl'] .chatUserName {
  padding-top: 0px!important;
}


.chat button {
  height: 20px;
}
</style>
