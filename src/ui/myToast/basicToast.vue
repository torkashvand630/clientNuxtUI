<script setup lang="ts">
import {useBasicToast} from "src/ui/myToast/basicToastStore.ts";
import {useToast} from "primevue/usetoast";
import {onMounted, watch} from "vue";
const toast = useToast();
const myToast = useBasicToast()
watch(myToast.message , (newValue, oldValue) => {
  console.log(newValue);
  console.log(oldValue);
  if(!newValue){

    return
  }
   if(newValue.value !== ''){
     let value = newValue.value;
     newValue.value='';
     toast.add({ severity: newValue.type, detail: value, life: 7000  });
     //, summary: 'Info'
   }
});
const onReply = () => {
  toast.removeGroup('bc');
  console.log(toast);
}

const onClose = () => {
  toast.removeGroup('bc');
}
onMounted(() => {
  console.log("<UNK>");
})
</script>

<template>
  <Toast />


</template>

<style scoped>

</style>
