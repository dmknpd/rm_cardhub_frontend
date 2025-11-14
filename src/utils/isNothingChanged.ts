export const isNothingChanged = <T extends object>(
  original: T,
  current: Partial<T>,
  fields: (keyof T)[]
): boolean => {
  return fields.every((field) => original[field] === current[field]);
};
