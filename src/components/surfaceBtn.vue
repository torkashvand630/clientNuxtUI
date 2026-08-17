<script setup>
import {useUiLayout} from "src/stores/useUiLayout.js";
import {HugeiconsIcon} from "@hugeicons/vue";
import {ColorsIcon} from "src/ui/icons";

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
} = useUiLayout();
</script>

<template>
  <UPopover :content="{ align: 'end', sideOffset: 4 }">
    <UButton color="neutral" variant="ghost" class="!w-7" aria-label="theme colors">
      <HugeiconsIcon :icon="ColorsIcon" :size="16" />
    </UButton>

    <template #content>
      <div class="config-panel p-3">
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
        <div class="flex items-center gap-2 mt-4">
          <label for="darkness2"> darkness </label>
          <USwitch id="darkness2" :model-value="darkness" size="sm" @update:model-value="toggleDarkness" />
        </div>

      </div>
    </template>
  </UPopover>
</template>
