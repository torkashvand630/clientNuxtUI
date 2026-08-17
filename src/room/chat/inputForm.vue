<template>
  <form v-if="!us.me.IsRecorder"  @submit.prevent="submit">
    <div class="boxHeader"   >
      <IconField class="chatField">
        <InputText v-if="us.perm.chat" v-model="chatStore.inputText" :placeholder="chatStore.getPlaceHolder"
                   :class="'chatInput ' + (chatStore.isPrivate ? 'chatInputPrivate' : '') " />
        <span v-else style="display: flex;padding: 10px"  >{{chatStore.getPlaceHolder}}</span>
        <InputIcon v-if="chatStore.inputText.length > 0" @click="submit"  :class="submitting ? 'pi pi-spin pi-spinner' : 'pi pi-send' "    />
        <InputIcon v-else-if="chatStore.chanelList.size>0 || (usePanelStore().activePanel==PanelType.Conference && ls.id>3)" class="pi pi-angle-down" @click="MenuToggle" style="cursor: pointer"  />
        <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" style="margin-top: .7rem" />
      </IconField>

      <pod-menu :pod="pod" :zone="zone" />
    </div>
  </form>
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
// import userManager from 'src/room/users/userManager.ts';
// import ChatItem from 'src/room/chat/chatItem.vue';
// import {Participant} from "src/model/model_pb.ts";
// import ChatDropDown from "src/room/chat/chatDropDown.vue";
import {usePanelStore} from "src/room/panelManager/panelStore.ts";
import {PanelType} from "src/model/messaging_pb.ts";
import {useLayoutStore} from "src/room/layout/layoutStore.ts";
import IconArrow from "@/assets/icon/iconArrow.vue";
import {useLayoutMStore} from "@/room/stores/layout.store.ts";
import type {PodInstance, PodZone} from "@/room/types/pod.ts";
import PodMenu from "@/room/components/podMenu.vue";
const layout = useLayoutMStore();
const props = defineProps<{
  pod: PodInstance;
  zone: PodZone;
}>();
const t = useLocalStore().get;
const myRef = ref();
const chatStore = useChatStore();
const us = useUsersStore();
const submitting = ref(false);
const menu = ref();
const items = ref();
const ls= useLayoutStore();
function forceShowChatPanel() {
  ls.chatForceMobileShow=!ls.chatForceMobileShow;
  ls.sidebarChatShow = false;
  ls.drawer=false;
}
async function MenuToggle(event:Event) {
  items.value=[]
  if(usePanelStore().activePanel==PanelType.Conference && ls.id>3){
    items.value.push(
        {
          label: '',
          items: [
            {
              label: t('showChatPanel'),
              icon: 'pi pi-qrcode',
              command: () => {
                forceShowChatPanel()
              }
            }
          ]
        }
    );
    items.value.push({
      separator: true
    },)
  }
  if (chatStore.isPrivate){
    items.value.push(
        {
          label: '',
          items: [
            {
              label: t('returnToPublicChat'),
              icon: 'pi pi-comments',
              command: () => {
                chatService.switchPrivateOrPublic(false)
              }
            }
          ]
        }
    );
    items.value.push({
      separator: true
    },)
  }

  if(chatStore.chanelList.size>0){

    let m= {
      label: t('send_private_chat'),
      items: []
    }
    chatStore.chanelList.forEach((a , b) => {
      let c ={
        label: a,
        icon: 'pi pi-user',
        command: () => {
          selectUserForChat(b)
        }
      }
      // @ts-ignore
      m.items.push(c);
    })

    items.value.push(m)
  }
  menu.value.toggle(event);
}
const submit = function() {
  let t = chatStore.inputText;
  if (t.trim() == '') return;
  submitting.value = true;
  setTimeout(() => {
    submitting.value = false;
  }, 1000);
  console.log(t);
  chatService.send(t);
};
function selectUserForChat(id: string) {
  console.log(id)
  chatStore.isPrivate = true
  chatStore.toUserId = id
  chatService.switchPrivate(id)
 // chatService.openChatPanel();
}
</script>



<style scoped>
.chatInput {
  max-height: 35px;
  width: 100%;
  border: 1px solid var(--p-surface-100);
  border-radius: 4px!important;
  font-size: 12px!important;
  background: none;
  /*background-color: var(--p-surface-200);*/
}
.p-dark .chatInput {
  border: 1px solid var(--p-surface-800);
  /*background-color: var(--p-surface-800);*/
}
.p-dark.darkness .chatInput {
  border: 1px solid var(--p-surface-900);
 /* background-color: var(--p-surface-900);*/
}
.p-dark.darkness .p-drawer  .chatInput {
  background-color: var(--p-surface-950);
}
.chatField {
  width: 100%;
  margin: 0;
  height: 100%;
  padding: 0;
}
</style>
