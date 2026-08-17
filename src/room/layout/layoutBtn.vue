<template>

    <Button text  severity="secondary"  icon="pi pi-th-large" @click="toggle" aria-haspopup="true"
            aria-controls="overlay_menu" class="!w-8" />
    <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" style="margin-top: .3rem" >
      <template  #start>
<!--        <template v-if="props.showReverseLayout!=='false'" #start>-->
<!--        <div   style="padding: 10px">-->
<!--          <Checkbox v-model="ls.reverseLayout" binary  inputId="ingredient1"   />-->
<!--          <label for="ingredient1">  {{ t('bottom_up_arrangement') }} </label>-->
<!--        </div>-->
<!--        <div  class="permItem" style="padding: 10px">-->
<!--          <label for="reverseLayout">  {{ t('bottom_up_arrangement') }}  </label>-->
<!--          <ToggleButton   v-model="ls.reverseLayout" inputId="reverseLayout" size="small" class="min-w-14"   @click="reverseLayoutClick" onLabel="On" offLabel="Off" />-->
<!--        </div>-->
        <div  class="permItem" style="padding: 10px">
          <ToggleSwitch v-model="ls.reverseLayout" inputId="reverseLayout"  @click="reverseLayoutClick"   style="font-size: 10px" />
          <label for="reverseLayout">  {{ t('bottom_up_arrangement') }} </label>
        </div>
          <div  class="permItem" style="padding: 10px">
            <ToggleSwitch v-model="ls.topBarInBottom" inputId="toolbarInBottom"  @click="topBarInBottomClick"   style="font-size: 10px" />
            <label for="toolbarInBottom">  {{ t('toolbarInBottom') }} </label>
          </div>
      </template>

      <template #submenulabel="{ item }">
        <span class="text-primary font-bold">{{ item.label }}</span>
      </template>
      <template #item="{ item, props }">
        <a v-ripple class="flex items-center" @click="itemClick(item)" v-bind="props.action">

          <span>{{ item.label }}</span>
          <Badge v-if="item.code===ls.id" class="ml-auto" :value="item.badge"/>

        </a>
      </template>

    </Menu>

</template>
<script setup>
import {ref} from "vue";
import {useLayoutStore} from "./layoutStore.ts";
import {useLocalStore} from "src/stores/localStore.ts";
import layout from "src/room/layout/layout.ts";
import {TmpUser} from "src/room/webrtc/tmpUser.js";
// import {usePWbStore} from "src/room/whiteboard/wbStore.js";
// import wbUtils from "src/room/whiteboard/wbUtils.js";

const props = defineProps({ showReverseLayout: true });
const t= useLocalStore().get
const ls = useLayoutStore();
const menu = ref();
const items = ref([]);
const toggle = (event) => {
  items.value =[];
  ls.layout.forEach(item => {
    let m = {
          label: t('layout') + ' ' + item.id,
          icon: 'pi pi-cog',
          code: item.id,
        }
    items.value.push(m)
  })
  menu.value.toggle(event);
};

const itemClick = (item) => {
  console.log(item);
  if(usePWbStore().tmpDisable) return
 // selectedItem.value = item.code;

  //ls.id=item.code;
  layout.setLayoutByID(item.code)

}

function reverseLayoutClick(){
  console.log(props.showReverseLayout)
  if(props.showReverseLayout === 'false') ls.reverseLayout = !ls.reverseLayout;
  wbUtils.addFakeResizeEffect()
}
function topBarInBottomClick(){
  console.log(props.showReverseLayout)
  if(props.showReverseLayout === 'false') ls.topBarInBottom = !ls.topBarInBottom;
  wbUtils.addFakeResizeEffect()
}

</script>


<style scoped>
.permItem {
  gap: 15px;
  display: flex;
  align-items: center;
  margin: 3px;
 border-bottom:  1px solid var(--p-menu-separator-border-color);
}

</style>
