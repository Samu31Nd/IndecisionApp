<!-- Fuente: https://tailwindcomponents.com/component/chat-layout -->
<template>
  <div
    class="h-screen flex flex-col max-w-lg mx-auto"
    :class="isDarkTheme ? 'bg-gray-900' : 'bg-gray-100'"
  >
    <!-- Chat Header -->
    <ChatHeader />
    <!-- Chat Messsages -->
    <ChatMessages :messages="messages" />
    <!-- MessageBox -->
    <MessageBox @send-message="onNewMessage" />
  </div>
</template>

<script setup lang="ts">
import ChatHeader from '@/components/chat/ChatHeader.vue';
import ChatMessages from '@/components/chat/ChatMessages.vue';
import MessageBox from '@/components/chat/MessageBox.vue';
import { getDarkTheme } from '@/composables/darkTheme';
import { useChat } from '@/composables/useChat';

const { messages, onNewMessage } = useChat();
const isDarkTheme = getDarkTheme();
</script>
