import { ref } from 'vue';

const darkTheme = ref(false);

export const getDarkTheme = () => darkTheme;
