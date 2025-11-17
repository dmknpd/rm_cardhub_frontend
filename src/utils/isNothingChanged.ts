export const isNothingChanged = <T extends object>(
  original: T,
  current: Partial<T>
): boolean => {
  return Object.keys(current).every((key) => {
    const k = key as keyof T;
    return original[k] === current[k];
  });
};
