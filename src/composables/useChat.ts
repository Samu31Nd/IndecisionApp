import { sleep } from '@/helpers/sleep';
import type { ChatMessage } from '@/interfaces/chat-message.interface';
import { getHerResponse } from '@/plugins/getAPIResponse.plugin';
import { getId } from '@/plugins/getId.plugin';
import { ref } from 'vue';

export const useChat = () => {
  const messages = ref<ChatMessage[]>([
    {
      id: getId(),
      message: 'Hello world!',
      itsMine: true,
    },
    {
      id: getId(),
      message: 'Si',
      image: 'https://yesno.wtf/assets/yes/15-3d723ea13af91839a671d4791fc53dcc.gif',
    },
  ]);

  const onNewMessage = async (text: string) => {
    if (text.trim().length === 0) return;

    messages.value.push({
      id: getId(),
      message: text,
      itsMine: true,
    });

    if (!text.endsWith('?')) return;

    await sleep(1);

    const { answer, image } = await getHerResponse();

    messages.value.push({
      id: getId(),
      message: answer,
      image: image,
    });
  };

  return {
    // Properties
    messages,
    // Methods
    onNewMessage,
  };
};
