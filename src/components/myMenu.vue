<template>
  <div class="card flex justify-center">
    <Button variant="text" raised rounded icon="pi pi-ellipsis-v" @click="toggle" aria-haspopup="true" aria-controls="overlay_menu" />
    <Menu ref="menu" id="overlay_menu"   :popup="true" style="top: 3.4rem" class="w-full md:w-60">

<!--      <template #start>-->
<!--        <div style="padding: 0px">-->
<!--          <Listbox v-model="selectedCity" @value-change="itemClick" :options="cities" optionLabel="name"  style="border: none" checkmark :highlightOnSelect="false" />-->
<!--        </div>-->

<!--      </template>-->

      <template #end >
        <ul id="overlay_menu_list" class="p-menu-list" role="menu" tabindex="0" data-pc-section="list">
          <li id="overlay_menu_0" class="p-menu-submenu-label" role="none" data-pc-section="submenulabel">
            <span class="text-primary font-bold">t('raise_hand')</span></li>
          <li   class="p-menu-item" role="menuitem" aria-label="en" data-p-focused="false" data-p-disabled="false" data-p="" data-pc-section="item">
            <div class="p-menu-item-content" data-p="" data-pc-section="itemcontent">
              <a class="flex items-center p-menu-item-link" tabindex="-1" data-pc-section="itemlink"><span>en</span>

              </a>
            </div>
          </li>
          <li   class="p-menu-item" role="menuitem" aria-label="fa" data-p-focused="false" data-p-disabled="false" data-p="" data-pc-section="item">
          <div class="p-menu-item-content" data-p="" data-pc-section="itemcontent">
           hhhhhhh
          </div>
          </li>
        </ul>
      </template>

    </Menu>
  </div>
</template>
<script setup>
import { ref } from "vue";
const menu = ref();
const toggle = (event) => {
  menu.value.toggle(event);
};

const itemClick = (event) => {
  console.log(event);
}

const selectedCity = ref();
const cities = ref([
  { name: 'New York', code: 'NY' },
  { name: 'Rome', code: 'RM' },
  { name: 'London', code: 'LDN' },
  { name: 'Istanbul', code: 'IST' },
  { name: 'Paris', code: 'PRS' }
]);

const items = ref([
  {
    separator: true
  },
  {
    label: 'Documents',
    items: [
      {
        label: 'New',
        icon: 'pi pi-plus',
        shortcut: '⌘+N'
      },
      {
        label: 'Search',
        icon: 'pi pi-search',
        shortcut: '⌘+S'
      }
    ]
  },
  {
    label: 'Profile',
    items: [
      {
        label: 'Settings',
        icon: 'pi pi-cog',
        shortcut: '⌘+O'
      },
      {
        label: 'Messages',
        icon: 'pi pi-inbox',
        badge: 2
      },
      {
        label: 'Logout',
        icon: 'pi pi-sign-out',
        shortcut: '⌘+Q'
      }
    ]
  },
  {
    separator: true
  }
]);
</script>


<style scoped>

</style>
