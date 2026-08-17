<script setup lang="ts">
import {ref} from "vue";
import User from "@primeicons/vue/user";
import Times from "@primeicons/vue/times";
import CreditCard from "@primeicons/vue/credit-card";
import Blank from "@primeicons/vue/blank";
import IconArrow from "@/assets/icon/iconArrow.vue";
import type {PodInstance} from "@/room/types/pod.js";
import type {PodZone} from "@/room/types/pod.js";
import podsMenu from "@/room/plugins/podsMenu.ts";
import {useLayoutMStore} from "@/room/stores/layout.store.ts";

const ls = useLayoutMStore();
const props = defineProps<{
  pod: PodInstance;
  zone: PodZone;
  // list: any[];
}>();
console.log(props);
const menu = ref();
const items = ref([]);
const menuToggle = (event) => {
  const pod = props.pod;
  const zone = props.zone;
  items.value = []

  if (zone == "main") {
    let item = {
      label: 'Main Stage',
      color: 'red',
      icon: User,

    }
    items.value.push(item)
  }


  const list = podsMenu.getMenu(props.pod, props.zone);
  list.forEach((item) => {
    items.value.push(item)
  })


  if (zone != "main") {
    let item = {
      label: 'select as Main Stage',
      color: 'red',
      icon: User,
      command: () => {
        // ls.se(props.pod, props.zone)

        ls.setMainPod(props.pod)
      }
    }
    items.value.push(item)

    item = {
      label: 'close this pod',
      color: 'red',
      icon: Times,
      linkClass: 'text-red-500! dark:text-red-400!',
      command: () => {
        if (zone == 'drawer') {
          ls.drawer = false;
          ls.mobilePod = null;
        } else ls.closePod(props.pod.type, props.zone)
      }
    }
    if (zone === "stage") {
      let item = {
        label: 'move to side',
        icon: User,
        command: () => {
          // ls.se(props.pod, props.zone)

          ls.closePod(pod.id)
          ls.addPod(pod.type,'side')
        }
      }
      items.value.push(item)
    }
    if (zone === "side") {
      let item = {
        label: 'move to stage',
        icon: User,
        command: () => {
          // ls.se(props.pod, props.zone)

          ls.closePod(pod.id)
          ls.addPod(pod.type,'stage')
        }
      }
      items.value.push(item)
    }
    items.value.push(item)
  }


  menu.value.toggle(event);
}

</script>

<template>
  <Menu ref="menu" :model="items" popup class="w-40">
    <template #start>
      <div class="p-3 pb-0">add to stage for all users</div>
    </template>
    <template #item="{ item, icon, label, props }">
      <a v-ripple class="flex items-center px-2.5 py-1.5 cursor-pointer" :class="item.linkClass" v-bind="props.action">
        <component :is="icon"/>
        <span class="ms-2 text-sm">{{ label }}</span>
        <Badge v-if="item.badge" class="ms-auto" :value="item.badge"/>
        <span v-if="item.shortcut"
              class="ms-auto border border-surface rounded-sm bg-emphasis text-muted-color text-xs px-1 py-0.5">{{
            item.shortcut
          }}</span>
      </a>
    </template>
  </Menu>
  <Button type="button" @click="menuToggle" icon="pi pi-ellipsis-v" severity="secondary" text size="small"
          class="small-btn" variant="outlined">


  </Button>
</template>

<style scoped>

</style>