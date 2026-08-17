<template>

  <div class="box">
    <Menu ref="menu" id="overlay_menu" :model="items" :popup="true"/>
    <div class="boxHeader" v-if="!us.me.IsRecorder" style="padding: 4px">
      <span>{{ t('users') }} ({{ us.users.size }})</span>
      <Button v-if="us.me.role" text @click="userSettingClick" class="!p-4">
        <IconSettings02/>
      </Button>

      <pod-menu :pod="pod" :zone="zone" />
    </div>
    <div class="boxBody" style="padding: 5px 0">
      <ScrollPanel   style="width: 100%; height:100%">
        <div style="display: flex;flex-direction: column">
        <div v-for="[a, b] in us.users" :key="a" class="userItem"
         :style=" b.role ? 'order:'+ b.JoinTime : 'order:' + (2  * Number(b.JoinTime )) " >

            <span>
                <HugeiconsIcon v-if="!b.raiseHand" :icon="UserIcon" :size="18"
                               :class=" b.role ? 'text-orange-500 ' : '' "/>
                 <icon-hand v-else width="18" height="18" style="color: #3b82f6"/>
            </span>

          <span v-if="us.me.role || us.perm.chat" v-ripple @click="selectItem(b as Participant , $event )"
                class="userItemDropDownIcon ripple-box">
              <HugeiconsIcon :icon="MoreHorizontalCircle01Icon" :size="16" class="pc !mt-1 !mx-1"/>
          </span>


          <span :class="'userItemName IsRecorder_' + b.IsRecorder ">
            {{ b.name }}
            <span v-if="a==us.me.id" class="mx-0.5" >({{ t('you') }})</span>
             <span v-if="b.reaction>0" class="!ms-1" >
                <user-reaction-icon :size="16" :reaction="b.reaction" color="orange" />
             </span>
          </span>
          <div style="height: 15px;">
            <i v-if="b.permission?.audio" class="userItemPermIcon pi pi-microphone" :id="'userItemMic-'+a"></i>
            <i v-if="b.permission?.video" class="userItemPermIcon pi pi-video"></i>
            <i v-if="b.permission?.board" class="userItemPermIcon pi pi-pencil"></i>
          </div>
<!--          <span v-if="b.raiseHand" class="!ms-1" >-->
<!--            <icon-hand  width="18" height="18"  />-->
<!--          </span>-->

        </div>
        </div>

        <ScrollTop target="parent" :threshold="100" icon="pi pi-arrow-up"
                   :buttonProps="{ severity: '', raised: true, rounded: true }"/>
      </ScrollPanel>
    </div>
  </div>
  <show-permission />
</template>
<script setup lang="ts">
import {useUsersStore} from 'src/room/users/usersStore';
import {useLocalStore} from 'src/stores/localStore';
import userManager from 'src/room/users/userManager.ts';
import type {Participant} from 'src/model/model_pb';
import {useUserManagerStore} from 'src/room/users/userManagerStore';
import {useSettingsStore} from 'src/room/settings/settingsStore';
import {reactive, ref} from 'vue';
//import PermissionService from 'src/room/users/permissionService';
import chatService from "src/room/chat/chatService.ts";
import IconHand from "src/assets/icon/iconHand.vue";
import {IconSettings02} from "@iconify-prerendered/vue-hugeicons";
import {MoreHorizontalCircle01Icon, UserIcon, UserSettings02Icon} from "@hugeicons/core-free-icons";
//import {PanelType} from "src/model/messaging_pb.ts";
import {HugeiconsIcon} from "@hugeicons/vue";
import ShowPermission from "src/room/users/showPermission.vue";
import UserReactionIcon from "src/room/component/userReaction/userReactionIcon.vue";
import type {PodInstance, PodZone} from "@/room/types/pod.ts";
import IconArrow from "@/assets/icon/iconArrow.vue";
import {useLayoutMStore} from "@/room/stores/layout.store.ts";
import PodMenu from "@/room/components/podMenu.vue";
const layout = useLayoutMStore();
//import FilesTable from 'src/room/file/filesTable.vue';
//import permissionService from 'src/room/users/permissionService';
//import ShowPermission from 'src/room/users/showPermission.vue';
//import ChatAction from 'src/room/chat/chatAction.vue';
//import UserMenu from 'src/room/users/userMenu.vue';
//import UserManager from "src/room/users/userManager.vue";
const props = defineProps<{
  pod: PodInstance;
  zone: PodZone;
}>();
console.log(props);
const us = useUsersStore();
const managerStore = useUserManagerStore();
const t = useLocalStore().get;
const items = ref([
  {
    label: 'Options',
    items: [
      {
        label: t('send_private_chat'),
        icon: 'pi pi-refresh',
        command: () => {
          console.log('0')
        }
      }
    ]
  }
]);

const menu = ref();
const selectItem2 = function (b: Participant) {
  console.log('selectItem2', b);
}
const selectItem = function (p: Participant, event: Event) {

  //let event=this.event
  console.log(p.name);
  us.selected = p
  //us.targetEl = '#userItem_' + item.id;
  managerStore.permissionModel.userID = p.id
  let m = [{
    label: p.name,
    items: [
      {
        label: t('send_private_chat'),
        icon: 'pi pi-comments',
        command: () => {
          chatService.switchPrivateOrPublic(true)
        }
      }
    ]
  }]

  if (us.me.role) {
    m[0].items.push({
      label: t('permissions'),
      icon: 'pi pi-sliders-h',
      command: () => {
        openUserModal('permissions')
      }
    })
    m[0].items.push({
      label: t('userManagement'),
      icon: 'pi pi-ban',
      command: () => {
        openUserModal('userManagement')
      }
    })
  }

  items.value = m
  menu.value.toggle(event);

}

function openUserModal(activeTab: string) {
  if (!us.me.role) return;
  let p = us.selected
  if (!p) return;

  useSettingsStore().drawer = false;
  useSettingsStore().title = t('userPermissionTitle') + p.name;
  useSettingsStore().activeTab = 'userManager';
  useSettingsStore().rDrawer = true;
  managerStore.blockUserToggleBtn = false;
  managerStore.tab.value = activeTab;
  console.log(p);
  let permissionModel = managerStore.permissionModel;

  permissionModel.userID = p.id;
  permissionModel.currentUserRole=p.role;
  // permissionModel.title = t('userPermissionTitle') + p.name
  permissionModel.type = 'user';
  let clone = Object.assign({}, p.permission);
  if (!clone) return;

  permissionModel.per = clone;
}

function userSettingClick() {
  if (!us.me.role) return;
  useSettingsStore().drawer = false;
  useSettingsStore().title = t('DefaultPermission');
  useSettingsStore().activeTab = 'userManager';
  useSettingsStore().rDrawer = true;
  managerStore.tab.value = 'permissions';
  let permissionModel = managerStore.permissionModel;
  permissionModel.userID = '';
  // permissionModel.title = t('DefaultPermission')
  permissionModel.type = 'default';
  let per = userManager.DefaultPermission;
  if (!per) return;
  let clone = Object.assign({}, per);
  if (!clone) return;
  permissionModel.per = clone;
}
</script>


<style scoped>
.userItemIcon {
  font-size: 10px;
  margin: 0;
  padding: 0;
  width: 16px;
  height: 16px;
  padding-block-start: 0px;
  padding-inline-start: 0px;
}

.userItemPermIcon {
  margin: 0 3px;
  opacity: 0.2;
}

.red {
  color: red;
}

.userItemDropDownIcon {
  margin: 0;
  padding: 0 5px;
  height: 22px;

  padding-block-start: 0px;
  padding-inline-start: 0px;
  cursor: pointer;
  border-radius: 6px;
}

.userItemDropDownIcon:hover {
  background-color: var(--p-surface-200);
}

.p-dark .userItemDropDownIcon:hover {
  background-color: var(--p-surface-700);
}

.userItemName {
  display: flex;
  margin: 0;
  width: 50%;
  /*min-width: 100px;*/
  /*max-width: 100px!important;*/
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  max-width: 180px;
  color: var(--p-button-text-secondary-color);
}

.userItem {
  display: flex;
  align-items: center;
  padding: 3px 7px !important;
  gap: 6px;
  max-height: 35px;
  overflow: hidden;
}

.userItem .pi {
  font-variant: all-small-caps;
}
.userItemName.IsRecorder_true{
  color: orangered!important;
}

.pi {
  font-size: 14px !important;
}

.userList {
  height: 100%;
  padding-top: 5px;
}
</style>
