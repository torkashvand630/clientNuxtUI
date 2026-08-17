<script setup>
import {ref} from 'vue';
import SelectLang from "src/ui/selectLang.vue";
import ConfigBtn from "src/components/configBtn.vue";
import {useJoinStore} from 'src/room/join/joinStore';
import {useLocalStore} from 'src/stores/localStore';
import {joinRoom} from 'src/room/join/joinRoom';

const t = useLocalStore().get;
const joinStore = useJoinStore();
const form = ref(null);
const isPwd = ref(true);

const submit = async () => {
  console.log('submit');
  joinRoom.join();

};

function joinByNewUser() {
  joinStore.latestJoinInfoEnable = false;
  //joinStore.latestJoinInfoEnable = false;
  joinRoom.GetMeetInfo();
}


</script>

<template>

  <div class="bg-surface-50 dark:bg-surface-950 flex items-center justify-center min-h-screen min-w-[100vw] overflow-hidden joinPage">
    <div class="flex flex-col items-center justify-center">
      <div style="border-radius: 56px; padding: 0.3rem;">
        <div class="w-full flex flex-col bg-surface-0 dark:bg-surface-900 py-5 px-8 sm:px-20"
             style="border-radius: 12px;min-height: 500px;min-width: 400px;justify-content: center">
          <div class="text-center mb-8">

            <div class="text-surface-900 dark:text-surface-0 text-3xl font-medium mb-4">
              {{ joinStore.meet.Title }}
            </div>

            <div v-if="joinStore.userName !== ''" class="text-muted-color font-medium">
              {{ joinStore.userName }}
            </div>
          </div>
          <div class="text-red text-center" v-if="joinStore.message !== ''">
            <p>
              {{ t(joinStore.message) }}
            </p>
          </div>
          <div>
            <form @submit.prevent="submit"  >
            <div v-if="joinStore.showFormInput && joinStore.showJoinBtn" class="flex flex-col gap-6" >

              <div class="flex flex-wrap gap-4">
                <div class="flex items-center gap-2">
                  <RadioButton v-model="joinStore.param.role" inputId="joinRole0" name="pizza" :value="0" />
                  <label for="joinRole0">{{ t('join_as_participant') }}</label>
                </div>
                <div class="flex items-center gap-2">
                  <RadioButton v-model="joinStore.param.role" inputId="joinRole1" name="pizza" :value="1" />
                  <label for="joinRole1">{{ t('join_as_admin') }}</label>
                </div>
              </div>

              <div >
                <label for="userName" class="block text-surface-900 dark:text-surface-0 text-sm font-medium  mb-2">{{ t('your_name') }}</label>
                <InputText v-model="joinStore.param.userName" size="small" id="userName" type="text" class="w-full md:w-[30rem]  "/>
              </div>


              <div v-if="(joinStore.param.role === 1 && joinStore.meet.AdminNeedPass) || (joinStore.param.role === 0 && joinStore.meet.UserNeedPass)">
                <label for="password1" class="block text-surface-900 dark:text-surface-0 font-medium text-sl mb-2">{{  t('password') }}</label>
                <Password v-model="joinStore.param.password" size="small" id="password1" :toggleMask="true" class="mb-4" fluid :feedback="false"></Password>
              </div>
            </div>
            <div v-if="joinStore.showJoinBtn" style="margin-top: 35px">
              <Button   :disabled="joinStore.disableJoinBtn" size="small"  type="submit" class="w-full"
                      :label="joinStore.latestJoinInfoEnable ? t('join_room') +' : ' + joinStore.latestJoinInfo.UserName : t('join_room') ">
                <i v-if="joinStore.submitting" class="pi pi-spin pi-spinner" style="font-size: 1rem"></i>
              </Button>
            </div>
            <div v-if="joinStore.latestJoinInfoEnable && joinStore.showJoinBtn " style="margin-top: 15px">
              <Button :disabled="joinStore.disableJoinBtn" size="small" @click="joinByNewUser" :label="t('join_as_new_user')" class="w-full"    ></Button>
            </div>
            </form>

          </div>

        </div>
        <div class="flex items-center justify-center" style="margin-top: 20px;position: relative">
          <select-lang/>
          <config-btn/>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pi-eye {
  transform: scale(1.6);
  margin-right: 1rem;
}

.pi-eye-slash {
  transform: scale(1.6);
  margin-right: 1rem;
}

</style>
