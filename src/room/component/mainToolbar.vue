<template>


  <template v-if="layout.width > 1200">
    <div class="topbar-brand">
      <select-lang />
      <user-raction />
      <layout-btn show-reverse-layout="true" />
<!--      <raise-hand />-->
      <volume-btn />
      <full-screen-btn />
      <config-btn />
    </div>
  </template>
  <div class="toolbarMainBtn">

    <template v-if="layout.width > 900">
      <Button v-if="us.perm.board " severity="secondary"
              v-tooltip.bottom="{ value: t('ProfessionalWhiteboard') }"
              size="small"  class="!p-1"
              @click="panelManager.onProfessionalWhiteboardIconClick()" aria-haspopup="true">
        <HugeiconsIcon :icon="PencilEdit02Icon" :size="22" :class="ps.activePanel===PanelType.WB ? 'pc' : ''" />
      </Button>

      <Button v-if="us.me.role" severity="secondary"
              v-tooltip.bottom="{ value: t('conference') }"
              class="!p-1"
              @click="panelManager.onConferenceIconClick()" aria-haspopup="true">
        <HugeiconsIcon :icon="ComputerUserIcon" :size="22" :class="ps.activePanel===PanelType.Conference ? 'pc' : ''"  />
      </Button>

      <Button severity="secondary"
              v-tooltip.bottom="{ value: t('file_management') }"
              class="!p-1"
              @click="fileIconClick" aria-haspopup="true">
        <HugeiconsIcon :icon="CloudUploadIcon" :size="22"   />
      </Button>

      <Button v-if="useOfficeFileStore().officeFileDto.enable"  severity="secondary"
              v-tooltip.bottom="{ value: t('office_file_management') }"
              class="!p-1"  @click="officeFileIconClick" aria-haspopup="true">
        <HugeiconsIcon :icon="Files02Icon" :size="22"  :class="ps.activePanel===PanelType.Office ? 'pc' : ''" />
      </Button>

      <Button v-if="useDiagramStore().model.enable && us.me.role" severity="secondary"
              v-tooltip.bottom="{ value: t('diagram') }"
              class="!p-1"  @click="panelManager.onDiagramIconClick()" aria-haspopup="true">
        <HugeiconsIcon :icon="ThreeDScaleIcon" :size="22"  :class="ps.activePanel===PanelType.Diagram ? 'pc' : ''" />
      </Button>

      <Button v-if="us.perm.player" severity="secondary"
              v-tooltip.bottom="{ value: t('mediaPlayer') }"
              style="padding: 5px"
              @click="playerIconClick" >
        <HugeiconsIcon :icon="PlaySquareIcon" :size="22" :class="ps.activePanel===PanelType.Player ? 'pc' : ''" />
      </Button>

      <Button   severity="secondary"
                v-tooltip.bottom="{ value: t('quiz') }"
                  class="!p-1"
                @click="quiz.iconClick()" aria-haspopup="true">
        <HugeiconsIcon :icon="HelpSquareIcon" :size="22"    />
      </Button>

      <Button v-if="us.me.role && useRecordStore().model.Enable" severity="secondary"
              v-tooltip.bottom="{ value: t('recordAndStream') }"
              style=" padding: 4px"
              @click="recordIconClick"  >
        <icon-record :style="useRecordStore().model.IsActive ? 'color:hotpink' : ''" />
      </Button>

    </template>
    <template v-else>
      <Button text size="small" severity="secondary" icon="pi pi-bars" @click="menuToggle" aria-haspopup="true"
              aria-controls="overlay_menu"/>
      <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" style="margin-top: .6rem" :class="'BottomBarMenu_'+ layoutStore.topBarInBottom" />
    </template>
  </div>


</template>

<script setup lang="ts">
//import SelectLang from 'components/SelectLang.vue';
import {useLayoutStore} from 'src/room/layout/layoutStore.ts';
// import raiseHand from 'src/room/component/raiseHand/raiseHand.vue';
import {useUsersStore} from 'src/room/users/usersStore';
import {usePanelStore} from 'src/room/panelManager/panelStore';
import {useLocalStore} from 'src/stores/localStore';
import {useSettingsStore} from 'src/room/settings/settingsStore';
import panelManager from 'src/room/panelManager/panelManager';
import {PanelType} from 'src/model/messaging_pb';
import {useOfficeFileStore} from 'src/room/office/officeFileStore';
import quiz from "src/room/quiz/quiz.ts";
import {ref} from "vue";
import chatService from "src/room/chat/chatService.ts";
import {useFileStore} from "src/room/file/fileStore.ts";
import RaiseHand from "src/room/component/raiseHand/raiseHand.vue";
import SelectLang from "src/ui/selectLang.vue";
import LayoutBtn from "src/room/layout/layoutBtn.vue";
import EndMeetBtn from "src/room/component/endMeetBtn.vue";
import FullScreenBtn from "src/room/component/fullScreen/fullScreenBtn.vue";
import VolumeBtn from "src/room/component/volumeBtn.vue";
import ConfigBtn from "src/components/configBtn.vue";

import IconRecord from "src/assets/icon/iconRecord.vue";

import {
  Activity03Icon,
  BoardMathIcon,
  CloudUploadIcon,
  ComputerUserIcon,
  Files02Icon, HelpSquareIcon, PencilEdit02Icon, PlaySquareIcon,
  Quiz01Icon, ThreeDScaleIcon,
  XVariableCircleIcon
} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/vue";
import UserRaction from "src/room/component/userReaction/userRaction.vue";
import {useRecordStore} from "src/room/record/recordStore.ts";
import {useDiagramStore} from "src/room/diagram/diagramStore.ts";
import {useLayoutMStore} from "@/room/stores/layout.store.ts";
import {useRoom} from "@/room/composables/useRoom.ts";
//import CodeBranch from '@primeicons/vue/code-branch';
//import ShareAlt from '@primeicons/vue/share-alt';
const {us , layout} = useRoom()


const ps=usePanelStore();
//const us = useUsersStore();
const layoutStore = useLayoutStore();
const t = useLocalStore().get;
const settingStore = useSettingsStore();
const menu = ref();
const items = ref();
const menuToggle = (event: Event) => {
  items.value = []
  if (us.me.role) {
    items.value.push({
      label: t('conference'),
      icon: 'pi pi-desktop',
      command: () => {
        panelManager.onConferenceIconClick()
      }
    });
  }
  if (us.perm.board) {
    items.value.push({
      separator: true
    })
    items.value.push({
      label: t('ProfessionalWhiteboard'),
      icon: 'pi pi-pen-to-square',
      command: () => {
        panelManager.onProfessionalWhiteboardIconClick()
      }
    });
  }

      items.value.push({
        separator: true
      })
      items.value.push({
        label: t('file_management'),
        icon: 'pi pi-cloud-upload',
        command: () => { fileIconClick() }
      });

  if (us.me.role) {
    items.value.push({
      separator: true
    })
    items.value.push({
      label: t('office_file_management'),
      icon: 'pi pi-file-word',
      command: () => { officeFileIconClick() }
    });
  }

  if (us.perm.player) {
    items.value.push({
      separator: true
    })
    items.value.push({
      label: t('mediaPlayer'),
      icon: 'pi pi-play-circle',
      command: () => { playerIconClick() }
    });
  }

  if (us.me.role) {
    items.value.push({
      separator: true
    })
    items.value.push({
      label: t('diagram'),
      icon: 'pi pi-share-alt',
      command: () => { panelManager.onDiagramIconClick()}
    });
  }

  items.value.push({
    separator: true
  })
  items.value.push({
    label: t('quiz'),
    icon: 'pi pi-question',
    command: () => { quiz.iconClick() }
  });

  if (us.me.role && useRecordStore().model.Enable) {
    items.value.push({
      separator: true
    })
    items.value.push({
      label: t('recordAndStream'),
      icon: 'pi pi-circle-fill',
      command: () => { recordIconClick() }
    });
  }

  menu.value.toggle(event);
};


let fileIconClick = function () {
  useFileStore().tab.value = 'list';
  settingStore.activeTab = 'file';
  settingStore.rDrawer = true;
  settingStore.title = t('file_management');
};
let recordIconClick = function () {
  // useFileStore().tab = 'list';
  settingStore.activeTab = 'record';
  settingStore.rDrawer = true;
  settingStore.title = t('recordAndStream');
};
let desktopStreamIconClick = function () {
  // useFileStore().tab = 'list';

  //panelStore.activePanel='Whiteboard'
  if (us.me.role === 0) return;
  settingStore.activeTab = 'desktopStream';
  settingStore.rDrawer = true;
  settingStore.title = t('desktopStream');
};
let officeFileIconClick = function () {
  useOfficeFileStore().tab.value = 'list';
  settingStore.activeTab = 'office';
  settingStore.rDrawer = true;
  settingStore.title = t('office_file_management');
};

let playerIconClick = function () {
  settingStore.activeTab = 'player';
  settingStore.rDrawer = true;
  settingStore.title = t('mediaPlayer');
};

</script>

<style>

.toolbarMainBtn {
  display: flex;
  gap: 6px;
}
</style>
