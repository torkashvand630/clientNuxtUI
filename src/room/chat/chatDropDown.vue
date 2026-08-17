<template>
  <Menu ref="menu" id="overlay_menu"   @toggle="toggle" :popup="true">
    <template #start>
      <div style="width: 280px">
<!--        <div style="padding: 5px; width: 100%;height: 35px;border-bottom:1px solid rgb(59 69 86 / 72%)">
          {{chatStore.current.text}}
        </div>-->
        <Tabs value="0">
          <TabList class="rounded-sm">
            <Tab value="0" v-if="us.perm.chat " as="div" class="flex items-center gap-2">
              <div class="deopDownTabItem">
                <i class="pi pi-reply"></i>
                <span class=" whitespace-nowrap">{{ t('reply') }}</span>
              </div>
            </Tab>
            <Tab value="1" v-if="us.me.role || us.me.id === chatStore.current.UserId" as="div" class="flex items-center gap-2">
              <div class="deopDownTabItem">
                <i class="pi pi-pen-to-square"></i>
                <span class=" whitespace-nowrap">{{ t('edit') }}</span>
              </div>
            </Tab>
            <Tab value="2" as="div" class="flex items-center gap-2">
              <div class="deopDownTabItem">
                <i class="pi pi-clone"></i>
                <span class=" whitespace-nowrap">{{ t('copy') }}</span>
              </div>
            </Tab>
            <Tab value="3" v-if="us.me.role && us.perm.chat && !chatStore.current.IsPrivate" as="div" class="flex items-center gap-2">
              <div v-if="chatStore.pinChatId!==chatStore.current.ID" class="deopDownTabItem">
                <i class="pi pi-thumbtack"></i>
                <span class="whitespace-nowrap">pin</span>
              </div>
              <div v-else class="deopDownTabItem">
                <i class="pi pi-bookmark"></i>
                <span class="whitespace-nowrap">unPin</span>
              </div>
            </Tab>
            <Tab value="4" v-if="us.me.role && us.perm.chat && chatStore.pinChatId!==chatStore.current.ID" as="div" class="flex items-center gap-2">
              <div class="deopDownTabItem">
                <i class="pi pi-trash"></i>
                <span class="whitespace-nowrap">{{ t('delete') }}</span>
              </div>
            </Tab>
            <Tab value="5" v-if="us.perm.chat && !chatStore.current.IsPrivate " as="div" class="flex items-center gap-2">
              <div class="deopDownTabItem">
                <i class="pi pi-heart"></i>
                <span class="whitespace-nowrap">{{t('reaction')}} </span>
              </div>
            </Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="0" as="p" class="m-0">
              <div class="tabPanelBody">
                <Textarea v-model="chatStore.replyText" placeholder="" rows="3" style="display: block;margin-bottom: 10px;font-size: 12px;width: 95%" />
                <Button  severity="secondary" raised size="small"  type="button" :label="t('send')" icon="pi pi-send"   @click="chatService.reply()" />
              </div>

            </TabPanel>
            <TabPanel value="1" as="p" class="m-0">
              <div class="tabPanelBody">
                <Textarea v-model="chatStore.currentClone.Text" placeholder="Normal" rows="3" style="display: block;margin-bottom: 10px;font-size: 12px;width: 95%" />
                <Button  severity="secondary" raised size="small"  type="button" :label="t('edit')" icon="pi pi-pen-to-square"   @click="chatService.edit()" />
              </div>
            </TabPanel>
            <TabPanel value="2" as="p" class="m-0">
              <div class="tabPanelBody">
                <Button  severity="secondary" raised size="small"  type="button" :label="t('copy')" icon="pi pi-clone" @click="copyChat" />
              </div>
            </TabPanel>
            <TabPanel value="3" as="p" class="m-0">
              <div class="tabPanelBody">
                <Button v-if="chatStore.pinChatId!==chatStore.current.ID"  severity="secondary" raised size="small"  type="button" label="pin message" icon="pi pi-thumbtack" @click="chatService.pin(chatStore.current.ID)" />
                <Button v-else  severity="secondary" raised size="small"  type="button" label="unPin message" icon="pi pi-bookmark" @click="chatService.pin('')" />
              </div>
            </TabPanel>
            <TabPanel   value="4" as="p" class="m-0" >
              <div class="tabPanelBody">
                <Button  severity="secondary" raised size="small"  type="button" :label="t('deleteThisChat')" icon="pi pi-trash" @click="chatService.deleteChat()" />
              </div>
            </TabPanel>
            <TabPanel   value="5" as="p" class="m-0" >
              <div class="tabPanelBody">
                <reaction-form/>
              </div>
            </TabPanel>
          </TabPanels>
        </Tabs>
        <div style="font-size: 10px ; text-align: center;padding: 4px;">{{appTimer.convertLocalTime(chatStore.current.InsertTime, localStore.current.name)}}</div>
      </div>
    </template>
  </Menu>
</template>
<script setup>
import {onMounted, ref} from "vue";
import {useLocalStore} from "src/stores/localStore.ts";
import {useChatStore} from "src/room/chat/chatStore.ts";
import {useUsersStore} from "src/room/users/usersStore.ts";
import chatService from "src/room/chat/chatService.js";
import appTimer from 'src/components/appTimer/appTimer.ts';
import chatReactionService from "src/room/chat/chatReaction.js";

import ReactionForm from "src/room/chat/reactionForm.vue";

const localStore=useLocalStore();
const t = useLocalStore().get;
const chatStore = useChatStore();
//const createTime=reactive(appTimer.convertLocalTime(chatStore.current.insertTime, localStore.current.name));
const us = useUsersStore();
const menu = ref();
function copyChat(){
  navigator.clipboard.writeText(chatStore.current.Text);
  setTimeout(()=>{
    chatStore.menuRef.hide()
  },500)

}



onMounted(() => {
  chatStore.menuRef = ref(menu.value);
});
</script>

<style scoped>
.p-tab {
  padding: 4px 2px !important;

}

.deopDownTabItem {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 2px 6px;
  margin-bottom: 0;
  font-weight: normal;
}
.deopDownTabItem .pi{
  font-variant: all-small-caps;
}
.p-tabpanels{
  padding: 5px;
  background: none;
}
.tabPanelBody{
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: center;
  min-height: 130px;
  justify-content:center;
}
.p-tablist{
  background:  var(--p-surface-200)!important;
}
.p-dark .p-tablist{
  background:  var(--p-surface-950)!important;
}
</style>
