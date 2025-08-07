export const sleep = (seconds: number = 1, ms: boolean = false) => {
  return new Promise((resolve) => {
    setTimeout(resolve, seconds * (ms ? 1 : 1000));
  });
};
