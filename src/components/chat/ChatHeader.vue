<template>
  <div
    class="p-4 text-white flex justify-between items-center"
    :class="checked ? 'bg-blue-700' : 'bg-blue-500'"
  >
    <span>Mi esposa</span>
    <!-- div para el dark theme -->
    <div class="items-center">
      <div
        class="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in"
      >
        <input
          type="checkbox"
          name="toggle"
          id="toggle"
          class="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
          v-model="checked"
        />
        <label
          for="toggle"
          class="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"
        ></label>
      </div>
      <label for="toggle">Dark theme.</label>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { getDarkTheme } from '@/composables/darkTheme';

const checked = getDarkTheme();
</script>

<style scoped>
.toggle-checkbox:checked {
  @apply: right-0 border-green-400;
  right: 0;
  border-color: #3c519b;
}
.toggle-checkbox:checked + .toggle-label {
  @apply: bg-green-400;
  background-color: #3c519b;
}
</style>
