<script setup lang="ts">
import {ref} from "vue";
import {useLocalStore} from "src/stores/localStore.ts";

import IconHand from "src/assets/icon/iconHand.vue";
import userReactionService from "src/room/component/userReaction/userReactionService.ts";
import {
  Coffee02Icon,
  FavouriteIcon, HelpSquareIcon, Sad01Icon,
  SmileIcon,
  SurpriseIcon,
  Target02Icon, ThumbsUpIcon,
  Tongue01Icon,
  Touch07Icon,
  TulipIcon
} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/vue";
import {useUsersStore} from "src/room/users/usersStore.ts";



const t= useLocalStore().get
const us = useUsersStore();


const menu = ref();

const toggle = (event:any) => {
  menu.value.toggle(event);
};
const send=(reaction: number)=>{
  userReactionService.send(reaction)
  setTimeout(()=>{
    menu.value.hide();
  },500)


}
</script>

<template>
  <Button text  severity="secondary"    @click="toggle" aria-haspopup="true"
          aria-controls="overlay_menu" class="!p-1"   >
    <icon-hand :color="us.raiseHandColor=='' ? 'currentColor' : us.raiseHandColor"  />
  </Button>
  <Menu ref="menu" id="overlay_menu"   :popup="true" style="margin-top: .3rem" >
    <template   #start>
      <div class="userReactionPanel">
        <Button text severity="secondary" @click="send(1)">
          <HugeiconsIcon :icon="SmileIcon"/>
        </Button>
        <Button text severity="secondary" @click="send(2)">
          <HugeiconsIcon :icon="FavouriteIcon"/>
        </Button>
        <Button text severity="secondary" @click="send(3)">
          <HugeiconsIcon :icon="Touch07Icon"/>
        </Button>
        <Button text severity="secondary" @click="send(4)">
          <HugeiconsIcon :icon="ThumbsUpIcon"/>
        </Button>
        <Button text severity="secondary" @click="send(5)">
          <HugeiconsIcon :icon="TulipIcon"/>
        </Button>
        <Button text severity="secondary" @click="send(6)">
          <HugeiconsIcon :icon="Target02Icon"/>
        </Button>
        <Button text severity="secondary" @click="send(7)">
          <HugeiconsIcon :icon="SurpriseIcon"/>
        </Button>
        <Button text severity="secondary" @click="send(8)">
          <HugeiconsIcon :icon="Sad01Icon"/>
        </Button>
        <Button text severity="secondary" @click="send(9)">
          <HugeiconsIcon :icon="HelpSquareIcon"/>
        </Button>
        <Button text severity="secondary" @click="send(10)">
          <HugeiconsIcon :icon="Coffee02Icon"/>
        </Button>
      </div>
    </template>
  </Menu>
</template>

<style scoped>
.userReactionPanel{
  padding: 6px 4px 0 4px;
}
.userReactionPanel button{
  padding: 6px!important;
}
</style>
