<template>
  <!-- Example Message -->
  <div v-if="itsMine" class="flex justify-end">
    <div
      class="p-2 rounded-lg max-w-xs"
      :class="isDarkTheme ? 'bg-blue-600 text-white' : 'bg-blue-200 text-black'"
    >
      {{ message }}
    </div>
  </div>

  <!-- Example Received Message -->
  <div v-else class="flex">
    <div
      class="p-2 rounded-lg max-w-xs"
      :class="isDarkTheme ? 'bg-gray-700 text-white' : 'bg-gray-300 text-black'"
    >
      <span class="capitalize">{{ message }}</span>
      <img
        v-if="image"
        :src="image"
        alt="Image Yes/No Respose"
        class="w-52 h-52 object-cover mt-2 rounded-md"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { getDarkTheme } from '@/composables/darkTheme';

const isDarkTheme = getDarkTheme();

interface Props {
  message: string;
  itsMine?: boolean;
  image?: string;
}

defineProps<Props>();
</script>
