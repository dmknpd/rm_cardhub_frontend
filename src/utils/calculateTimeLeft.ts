export const getSecondsLeft = (end_time: Date): number => {
  const diff = new Date(end_time).getTime() - Date.now();
  return diff > 0 ? Math.floor(diff / 1000) : 0;
};
