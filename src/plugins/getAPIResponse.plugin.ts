import type { YesNoResponse } from '@/interfaces/yes-no.response';

export const getHerResponse = async () => {
  try {
    const resp = await fetch('https://yesno.wtf/api');
    return (await resp.json()) as YesNoResponse;
  } catch (error) {
    console.log(error);
    const defaultResponse: YesNoResponse = {
      answer: "I'm not available at the moment, sorry :(",
      forced: true,
      image: '',
    };
    return defaultResponse;
  }
};
