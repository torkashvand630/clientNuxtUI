<script setup lang="ts">
import {usePrimeLayout} from "src/stores/usePrimeLayout";
import AppConfig from "src/components/AppConfig.vue";
import MyMenu from "src/components/myMenu.vue";
import {onMounted} from "vue";
import initApp from "src/plugins/initApp.ts";
import SurfaceBtn from "src/components/surfaceBtn.vue";
const { primaryColors, surfaces, primary, surface, isDarkMode, updateColors ,
  setDarkMode, setSurface , setPrimary , toggleDarkMode ,  darkness,
  toggleDarkness , setDarkness} = usePrimeLayout();

onMounted(() => {
  let theme = ''
  let storageTheme = localStorage.getItem('theme');
  if (!storageTheme || storageTheme == '') {
    initApp.setDarkMode(true);

  }else {
    if ( storageTheme === 'dark_mode' && !isDarkMode) {
      setDarkMode(true);

    }
    if ( storageTheme === 'light_mode' && isDarkMode) {
      setDarkMode(false);

    }
    if(storageTheme === 'dark_mode'){
      initApp.setDarkMode(true);
    }else {
      initApp.setDarkMode(false);
    }
  }


  let primaryColors=localStorage.getItem('primaryColors');
  if (primaryColors != null && primaryColors != '') {
    updateColors('primary', primaryColors);
  }else {
    updateColors('primary' , 'lime')
  }

  let surfaceStorage=localStorage.getItem('surface');
  if (surfaceStorage != null && surfaceStorage != '') {
    updateColors('surface', surfaceStorage);
  }else {
    updateColors('surface' , 'soho')
  }

  let storageDarkness = localStorage.getItem('darkness');
  if (storageDarkness != null  ) {
    if( storageDarkness=='false'     )   setDarkness(false);
    else setDarkness(true);

  }
  console.log('storageDarkness',storageDarkness);


});



</script>

<template>
  <surface-btn />
    <Button type="button" size="small" :icon=" isDarkMode ? 'pi pi-moon' :  'pi pi-sun'"  severity="secondary"
            @click="toggleDarkMode" text  class="!text-xs !w-7"  />


<!--    <div class="relative">
      <Button
          v-styleclass="{
                            selector: '#kkk',
                            enterFromClass: 'hidden',
                            enterActiveClass: 'animate-scalein',
                            leaveToClass: 'hidden',
                            leaveActiveClass: 'animate-fadeout',
                            hideOnOutsideClick: true,
                        }"
          icon="pi pi-cog"
          text
          rounded
          size="18px"
          aria-label="Settings"
      />
      <AppConfig />
    </div>-->


</template>

<style scoped>

</style>
