<template>
  <Drawer v-model:visible="ls.drawer"   :position="localStore.isRtl ? 'right' : 'left'" style="width: 420px; max-width: 100%">
    <chats v-if="ls.sidebarChatShow" />
    <users v-if="ls.sidebarUsersShow" />
  </Drawer>
  <div class="topbar-brand">
    <div class="iconBadgeItem">
      <Button text severity="secondary" size="small" rounded  @click="chatIconClick" aria-haspopup="true" style="padding: 3px" >
        <icon-chat />
      </Button>
      <span v-if="!ls.chatPanelIsVisible && chatStore.unReadMessage>0" class="iconBadge iconBadgeChat bg-primary">{{ chatStore.unReadMessage }}</span>
    </div>

    <div v-if="chatStore.getPrivateChanel.length>0 && false" >
      <Button text size="small" severity="secondary" icon="pi pi-angle-down" @click="toggle" aria-haspopup="true" aria-controls="overlay_menu" />
      <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" style="top: 3rem" />
    </div>
    <div class="iconBadgeItem">
      <Button text severity="secondary"   @click="usersIconClick" aria-haspopup="true" style="padding: 5px" >
        <icon-users />
      </Button>
      <span v-if="!ls.userPanelIsVisible"  class="iconBadge iconBadgeUser bg-primary"  >{{ us.users.size }}</span>
    </div>

  </div>


</template>
<script setup lang="ts">

import {useLocalStore} from "src/stores/localStore.ts";
import {useLayoutStore} from "src/room/layout/layoutStore.ts";
import Chats from "src/room/chat/chats.vue";
import Users from "src/room/users/users.vue";
import {useUsersStore} from "src/room/users/usersStore.ts";
import {useChatStore} from "src/room/chat/chatStore.ts";
import {usePanelStore} from "src/room/panelManager/panelStore.ts";
import {useSettingsStore} from "src/room/settings/settingsStore.ts";
import chatService from "src/room/chat/chatService.ts";
import {PanelType} from "src/model/messaging_pb.ts";
import {ref} from "vue";

import IconUsers from "src/assets/icon/iconUsers.vue";
import IconChat from "src/assets/icon/iconChat.vue";

const ls=useLayoutStore()
const localStore = useLocalStore();
const us = useUsersStore();
const t = useLocalStore().get;
const chatStore = useChatStore()
const panelStore = usePanelStore()

const settingStore = useSettingsStore()
let chatIconClick = function () {
  useChatStore().unReadMessage = 0;
  if (ls.id < 4) {

    ls.chatShow = !ls.chatShow;
    return;
  }
  if (ls.chatForceMobileShow && ls.id>3 && panelStore.activePanel==PanelType.Conference ){
    ls.chatForceMobileShow=false;
    return;
  }
  ls.drawer = !ls.drawer;
  ls.sidebarUsersShow = false;
  if (ls.drawer) {
    ls.sideBarShow = 1;
    ls.sidebarChatShow = true;
  } else {
    ls.sideBarShow = 0;
    ls.sidebarChatShow = false;
  }
};

let usersIconClick = function () {
  us.unShowNewUser = 0;

  if (ls.id < 4) {
    ls.usersShow = !ls.usersShow;
    return;
  }
  ls.drawer = !ls.drawer;
  ls.sidebarChatShow = false;
  if (ls.drawer) {
    ls.sideBarShow = 1;
    ls.sidebarUsersShow = true;
  } else {
    ls.sideBarShow = 0;
    ls.sidebarUsersShow = false;
  }
};

function selectUserForChat(id: string) {
  console.log(id)
  chatStore.isPrivate = true
  chatStore.toUserId = id
  chatService.openChatPanel();
}

function forceShowChatPanel() {
  ls.chatForceMobileShow=!ls.chatForceMobileShow;
  ls.sidebarChatShow = false;
}

const menu = ref();
const items = ref();

const toggle = (event:Event) => {
  items.value=[]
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

  if(chatStore.getPrivateChanel.length>0){

    let m= {
      label: t('send_private_chat'),
      items: []
    }
    chatStore.getPrivateChanel.forEach((a : any) => {
      let c ={
        label: a.userName,
        icon: 'pi pi-user',
        command: () => {
          selectUserForChat(a.userId)
        }
      }
      // @ts-ignore
      m.items.push(c);
    })

    items.value.push(m)
  }




  menu.value.toggle(event);
};

</script>



<style scoped>
.iconBadgeItem {
  width: 35px;
  display: flex;
  justify-content: flex-end;
  flex-direction: row-reverse;
  align-items: center;
}
.iconBadge{
  border-radius: 8px;
  font-size: 10px;
  margin-top: -22px;
  /* margin-right: -5px; */

  padding: 0 2px;
  padding-top: 2px;
  z-index: 10;
  color: black;
  /* display: none; */
  position: fixed;
  /* right: 4px; */
}
.iconBadgeUser{
  margin-left: 0;
}
.iconBadgeChat{
  margin-left: -5px;
}
 [dir="rtl"] .iconBadgeChat{
    margin-right: -5px;
   margin-left: 0;
 }
</style>
