export const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const ls = () => {
  return {
    get: (name: string) =>
      localStorage.getItem(name) ? JSON.parse(localStorage.getItem(name)!) : 0,
    set: (name: string, value: any) => {
      localStorage.setItem(name, JSON.stringify(value));
    },
  };
};
