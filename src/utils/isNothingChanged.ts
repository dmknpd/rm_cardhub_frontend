export const isNothingChanged = <T extends object>(
  original: T,
  current: Partial<T>
): boolean => {
  return Object.keys(current).every((key) => {
    const k = key as keyof T;
    const originalValue = original[k];
    const currentValue = current[k];

    if (Array.isArray(originalValue) && Array.isArray(currentValue)) {
      if (originalValue.length !== currentValue.length) return false;

      return originalValue.every((val, i) => val === currentValue[i]);
    }

    return originalValue === currentValue;
  });
};
