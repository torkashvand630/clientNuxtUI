<template>
  <div class="flex justify-center" style="gap: 3px">
<!--    <Menu ref="menu" :model="items" popup class="w-40">-->
<!--      <template #start>-->
<!--        <div class="p-3 pb-0">add to stage for all users</div>-->
<!--      </template>-->
<!--    </Menu>-->
<!--    <Button type="button" @click="menuToggle" severity="secondary" raised size="small" class="small-btn"-->
<!--            variant="outlined">-->
<!--      add to stage-->
<!--      <icon-arrow/>-->
<!--    </Button>-->

<!--    <Menu ref="sideMenu" :model="sideItems" popup class="w-40">-->
<!--      <template #start>-->
<!--        <div class="p-3 pb-0">add to side</div>-->
<!--      </template>-->
<!--    </Menu>-->
<!--    <Button type="button" @click="sideMenuToggle" severity="secondary" raised size="small" class="small-btn"-->
<!--            variant="outlined">-->
<!--      side-->
<!--      <icon-arrow/>-->
<!--    </Button>-->



<!--    <Menu ref="mianStageMenu" :model="mianStageItems" popup class="w-40">
    </Menu>
    <Button type="button" @click="mianStageMenuToggle" severity="secondary" raised size="small" class="small-btn"
            variant="outlined">
      mian stage
      <icon-arrow/>
    </Button>

    <Menu ref="mobileMenu" :model="mobileItems"   popup class="w-40">
    </Menu>
    <Button type="button" @click="mobileMenuToggle" severity="secondary" raised size="small" class="small-btn"
            variant="outlined">
      mobile
      <icon-arrow/>
    </Button>-->

    <TieredMenu  ref="podsMenu" :model="podsItems"   popup class="w-40">
      <template #item="{ item, icon, props, hasSubmenu }">
        <a v-ripple class="flex items-center px-3 py-2 cursor-pointer" v-bind="props.action">
          <component :is="icon" />
          <span class="ms-2 text-sm">{{ item.label }}</span>
          <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
          <span v-if="item.shortcut" class="ml-auto border border-surface rounded-sm bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
          <AngleRight v-if="hasSubmenu && !useLocalStore().isRtl" class="ms-auto" />
          <AngleLeft v-if="hasSubmenu && useLocalStore().isRtl" class="ms-auto" />
        </a>
      </template>
    </TieredMenu >
    <Button type="button" @click="podsMenuToggle" severity="secondary" raised size="small" class="small-btn"
            variant="outlined" >
       pods
      <icon-arrow/>
    </Button>

    <Menu ref="layoutMenu" :model="layoutItems" popup class="w-40">
    </Menu>
    <Button type="button" @click="layoutMenuToggle" severity="secondary" raised size="small" class="small-btn"
            variant="outlined">
      layout
      <icon-arrow/>
    </Button>
  </div>
  <!--  <Check />-->
  <!--  <Times />-->
  <!--  <Search />-->
  <!--  <User />-->
</template>

<script setup>
import Blank from '@primeicons/vue/blank';
import Cog from '@primeicons/vue/cog';
import CreditCard from '@primeicons/vue/credit-card';
import User from '@primeicons/vue/user';

const {meeting, attendees, chat, layout, leave, endMeeting} = useRoom()
import {ref} from 'vue';
import panelManager from "@/room/panelManager/panelManager.js";
import quiz from "@/room/quiz/quiz.js";
import {useRecordStore} from "@/room/record/recordStore.js";
import {useUsersStore} from "@/room/users/usersStore.js";
import {useLayoutStore} from "@/room/layout/layoutStore.js";
import {useLocalStore} from "@/stores/localStore.js";
import {useRoom} from "@/room/composables/useRoom.js";
import {AllPodRegistry, podRegistry} from "@/room/stores/podRegistry.js";
import IconArrow from "@/assets/icon/iconArrow.vue";
import {AngleLeft, AngleRight} from "@primeicons/vue";

const us = useUsersStore();

const t = useLocalStore().get;

const menu = ref();
const items = ref([
  {
    label: 'My Account',
    icon: 'pi pi-link',
    items: [
      {label: 'Profile', icon: User},
      {label: 'Billing', icon: CreditCard},
      {label: 'Settings', icon: 'pi pi-link'}
    ]
  },
  {separator: true},
  {
    label: 'Notifications',
    items: [
      {label: 'Enable notifications', icon: Blank},
      {label: 'Play sound', icon: 'pi pi-th-large'}
    ]
  },
  {separator: true},
  {
    label: 'Appearance',
    items: [
      {label: 'Light', icon: Blank},
      {label: 'Dark', icon: Blank},
      {label: 'System', icon: Blank}
    ]
  }
]);
const menuToggle = (event) => {
  items.value = []

  items.value.push({
    label: t('conference'),
    icon: Cog,
    command: () => {
      panelManager.onConferenceIconClick()
    }
  });
  AllPodRegistry.forEach((pod) => {

    const n = {
      label: pod.id,
      icon: pod.icon,
      command: () => {
        layout.addPod(pod.id, 'stage')
      }
    };
    items.value.push(n)
  })


  menu.value.toggle(event);
};

const sideMenu = ref();
const sideItems = ref([
  {
    label: 'My Account',
    icon: 'pi pi-link',
    items: [
      {label: 'Profile', icon: User},
      {label: 'Billing', icon: CreditCard},
      {label: 'Settings', icon: 'pi pi-link'}
    ]
  },
  {separator: true},
  {
    label: 'Notifications',
    items: [
      {label: 'Enable notifications', icon: Blank},
      {label: 'Play sound', icon: 'pi pi-th-large'}
    ]
  },
  {separator: true},
  {
    label: 'Appearance',
    items: [
      {label: 'Light', icon: Blank},
      {label: 'Dark', icon: Blank},
      {label: 'System', icon: Blank}
    ]
  }
]);
const sideMenuToggle = (event) => {
  sideItems.value = []


  AllPodRegistry.forEach((pod) => {

    const n = {
      label: pod.id,
      icon: pod.icon,
      command: () => {
        layout.addPod(pod.id, 'side')
      }
    };
    sideItems.value.push(n)
  })


  sideMenu.value.toggle(event);
};

const layoutMenu = ref();
const layoutItems = ref([
  {
    label: 'My Account',
    icon: 'pi pi-link',
    items: [
      {label: 'Profile', icon: User},
      {label: 'Billing', icon: CreditCard},
      {label: 'Settings', icon: 'pi pi-link'}
    ]
  },
  {separator: true},
  {
    label: 'Notifications',
    items: [
      {label: 'Enable notifications', icon: Blank},
      {label: 'Play sound', icon: 'pi pi-th-large'}
    ]
  },
  {separator: true},
  {
    label: 'Appearance',
    items: [
      {label: 'Light', icon: Blank},
      {label: 'Dark', icon: Blank},
      {label: 'System', icon: Blank}
    ]
  }
]);
const layoutMenuToggle = (event) => {
  layoutItems.value = []


  layoutItems.value.push({
    label: 'toggleS tage Direction',
    icon: 'pi pi-desktop',
    command: () => {
      layout.toggleStageDirection()
    }
  })

  layoutItems.value.push({
    label: 'toggle Side',
    icon: 'pi pi-desktop',
    command: () => {
      layout.toggleSide()
    }
  })


  layoutMenu.value.toggle(event);
};

const mianStageMenu = ref();
const mianStageItems = ref([]);
const mianStageMenuToggle = (event) => {
  mianStageItems.value = []
  AllPodRegistry.forEach((pod) => {

    const n = {
      label: pod.id,
      icon: pod.icon,
      command: () => {
        layout.setMainPod(pod)
      }
    };
    mianStageItems.value.push(n)
  })


  mianStageMenu.value.toggle(event);
};

const mobileMenu = ref();
const mobileItems = ref([]);
const mobileMenuToggle = (event) => {
  mobileItems.value = []
  AllPodRegistry.forEach((pod) => {

    const n = {
      label: pod.id,
      icon: pod.icon,
      command: () => {
        layout.addMobilePod(pod)
      }
    };
    mobileItems.value.push(n)
  })


  mobileMenu.value.toggle(event);
};

const podsMenu = ref();
const podsItems = ref([]);
const podsMenuToggle = (event) => {
  podsItems.value = []
  AllPodRegistry.forEach((pod) => {

        const b = {
          label: pod.id,
          icon: pod.icon,
          items: []
        }

        let n = {
          label: "show in drawer",
          icon: pod.icon,
          command: () => {
            layout.addMobilePod(pod)
          }
        };
        b.items.push(n)

        n = {
          label: "add in sidebar",
          icon: pod.icon,
          command: () => {
            layout.addPod(pod.id, 'side')
          }
        };
        b.items.push(n)

        n = {
          label: "add in main panel",
          icon: pod.icon,
          badge: 2,
          command: () => {
            layout.addPod(pod.id, 'stage')
          }
        };
        b.items.push(n)

        n = {
          label: "select as main stage",
          icon: pod.icon,
          command: () => {
            layout.setMainPod(pod)
          }
        };
        b.items.push(n)

        podsItems.value.push(b)
      }
  )
  console.log(podsItems.value)


  podsMenu.value.toggle(event);
};

</script>
<style >
.p-tieredmenu-overlay{
  max-height: 99% !important;
  /*overflow: auto;*/
}
.p-tieredmenu-mobile{
  overflow: auto!important;
  width: 250px!important;
}
</style>