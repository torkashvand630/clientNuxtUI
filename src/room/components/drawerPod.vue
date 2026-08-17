<script setup lang="ts">
import {ref} from "vue";
import {useLayoutMStore} from "@/room/stores/layout.store.ts";
import {useLocalStore} from "@/stores/localStore.ts";
import SelectPod from "@/room/components/selectPod.vue";
const t = useLocalStore().get;
const localStore = useLocalStore();

const open = ref(false)

</script>

<template>
  <Drawer v-model:visible="useLayoutMStore().drawer"     :position="localStore.isRtl ? 'right' : 'left'" style="width: 500px; max-width: 100%">

      <div style="width: 500px; max-width: 100%;height: 100%">
        <select-pod v-if="useLayoutMStore().mobilePod!=null" :pod="useLayoutMStore().mobilePod" zone="drawer" />
      </div>

  </Drawer>

<!--    <UDrawer
        v-model:open="useLayoutMStore().drawer"
        :overlay="true"
        close
        :dismissible="true"
        :modal="true"
        :handle="false"
        direction="right"
    >
      <UButton label="Open" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-up" />

      <template #body>
        <div style="width: 500px; max-width: 100%;height: 100%">
        <select-pod v-if="useLayoutMStore().mobilePod!=null" :pod="useLayoutMStore().mobilePod" zone="side" />
        </div>
      </template>
    </UDrawer>-->

</template>

<style scoped>

</style>