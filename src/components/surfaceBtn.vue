<script setup>
import {usePrimeLayout} from "src/stores/usePrimeLayout.js";
import {ref} from "vue";

const {
  primaryColors,
  surfaces,
  primary,
  surface,
  isDarkMode,
  updateColors,
  setDarkMode,
  setSurface,
  setPrimary,
  darkness,
  toggleDarkness
} = usePrimeLayout();

const menu = ref();
const toggle = (event) => {
  menu.value.toggle(event);
};
</script>

<template>
  <Button text severity="secondary"  icon="pi pi-palette" @click="toggle" aria-haspopup="true"
          aria-controls="overlay_menu" class="!w-7" />
  <Menu ref="menu" id="overlay_menu" :popup="true" style="margin-top: .3rem">
    <template #start>
      <div class="config-panel">
        <div>
          <span class="config-label">Primary</span>
          <div class="config-colors">
            <button
                v-for="pc of primaryColors"
                :key="pc.name"
                type="button"
                :title="pc.name"
                :class="['color-button', { selected: primary === pc.name }]"
                :style="{ backgroundColor: pc.palette['500'] }"
                @click="updateColors('primary', pc.name)"
            />
          </div>

        </div>
        <div style="padding-top: 14px">
          <span class="config-label">Surface</span>
          <div class="config-colors">
            <button
                v-for="s of surfaces"
                :key="s.name"
                type="button"
                :title="s.name"
                :class="[
                            'color-button',
                            {
                                selected: surface
                                    ? surface === s.name
                                    : isDarkMode
                                    ? s.name === 'gray'
                                    : s.name === 'slate',
                            },
                        ]"
                :style="{ backgroundColor: s.palette['500'] }"
                @click="updateColors('surface', s.name)"
            />
          </div>
        </div>
<!--        <div class="flex items-center gap-2 mt-4">-->
<!--          <Checkbox v-model="darkness" inputId="darkness" binary  @click="toggleDarkness"   />-->
<!--          <label for="darkness"> darkness </label>-->
<!--        </div>-->
        <div class="flex items-center gap-2 mt-4">
          <label for="darkness2"> darkness </label>
          <ToggleButton v-model="darkness" inputId="darkness2" size="small" class="min-w-16" binary @click="toggleDarkness" onLabel="On" offLabel="Off" />
        </div>

      </div>
    </template>
  </Menu>
</template>
