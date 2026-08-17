<template>

    <Button text severity="secondary" size="small"   icon="pi pi-language" @click="toggle" aria-haspopup="true"
            aria-controls="overlay_menu" class="!w-7"/>
    <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" style="margin-top: .3rem"  >

      <template #submenulabel="{ item }">
        <span class="text-primary font-bold">{{ item.label }}</span>
      </template>
      <template #item="{ item, props }">
        <a v-ripple class="flex items-center" @click="itemClick(item)" v-bind="props.action">
          <Avatar :image="'/img/flag/'+item.name+'.svg'" class="mr-2 flagAvatar" size="normal" shape="circle" />


          <span>{{ item.label }}</span>
          <Badge v-if="item.code===localStore.current.id" class="ml-auto" :value="item.badge"/>

        </a>
      </template>

    </Menu>


</template>
<script setup>
import {onMounted, ref} from "vue";
import {langSelect} from "src/ui/langSelect.js";
import {useLocalStore} from "stores/localStore.js";
import {usePWbStore} from "src/room/whiteboard/wbStore.js";
const localStore = useLocalStore();
const t = useLocalStore().get;
const menu = ref();
const toggle = (event) => {
  items.value =[];

  localStore.list.forEach(item => {
    let m = {
      label: item.title,
      icon: 'pi pi-cog',
      code: item.id,
      name: item.name
    }
    items.value.push(m)
  })
  menu.value.toggle(event);
  console.log(localStore.list);
  return
  items.value=[

    {
      label:   t('raise_hand') ,
      items: [
        {
          label: 'en',
          icon: 'pi pi-cog',
          code: 0,
        },
        {
          label: 'fa',
          icon: 'pi pi-inbox',
          code: 1,
        }
      ]
    }
  ];

};

const itemClick = (item) => {
  console.log(item);
  if(usePWbStore().tmpDisable) return
  langSelect.selectByID(item.code);
  selectedItem.value = item.code;
}

const selectedItem = ref(0);


const items = ref([

  {
    label:   "t('raise_hand')" ,
    items: [
      {
        label: 'en',
        icon: 'pi pi-cog',
        code: 0,
      },
      {
        label: 'fa',
        icon: 'pi pi-inbox',
        code: 1,
      }
    ]
  }
]);

onMounted(() => {

})

</script>


<style scoped>
.flagAvatar{
  width: 25px!important;
  height: 20px!important;
}
</style>

