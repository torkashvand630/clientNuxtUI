<template>
  <div style="margin: 7px">
    <span v-if="qs.tab.value!='list' " >{{qs.DrawerTitle}}</span>
  </div>
  <SelectButton v-model="tab" :options="options"  optionLabel="label" dataKey="value" aria-labelledby="custom"  fluid >
    <template #option="slotProps">
      <i :class="slotProps.option.icon"></i>
      <span  >{{ slotProps.option.label }}</span>
    </template>
  </SelectButton>

  <div style="padding-top: 15px;max-width: 100%" >

    <list v-if="tab.value=='list' && us.me.role "/>
    <create v-if="tab.value=='edit' && us.me.role "/>
    <answer v-if="tab.value=='answer' " />
    <result v-if="tab.value=='result' && us.me.role " />
  </div>

</template>

<script setup lang="ts">
import {useUsersStore} from "src/room/users/usersStore.ts";
import {useQuizStore} from "src/room/quiz/quizStore.ts";
import {useLocalStore} from "src/stores/localStore.ts";
import {onMounted, reactive, ref , watch } from "vue";
import Create from "src/room/quiz/create.vue";
import Answer from "src/room/quiz/answer.vue";
import Result from "src/room/quiz/result.vue";
import List from "@/room/office/list.vue";

const us=useUsersStore()
const qs = useQuizStore();
const t = useLocalStore().get;
const tab = ref({ icon: 'pi pi-file-edit', value: 'edit', label: t('edit') });

const localStore = useLocalStore();


const options = ref([
  { icon: 'pi pi-question', value: 'answer', label: t('answer') },
]);

onMounted(()=>{
  if(us.me.role ){
    options.value=[
      { icon: 'pi pi-list', value: 'list',label: 'list'},
      { icon: 'pi pi-file-edit', value: 'edit', label: t('edit') },
      { icon: 'pi pi-question', value: 'answer', label: t('answer') },
      { icon: 'pi pi-chart-bar', value: 'result', label: t('result') },
    ]
  }
  tab.value=qs.tab
  qs.userSelectedAnswer=0
  qs.DrawerTitle=t('questionNumber')+ " : "+ qs.question.qid
})
watch(qs.tab, (newValue, oldValue) => {
  tab.value=newValue
});
watch(tab, (newValue, oldValue) => {
  if(!newValue){
    tab.value=oldValue;
    return
  }
  qs.tab.value=newValue.value
});
</script>



<style scoped>

</style>
