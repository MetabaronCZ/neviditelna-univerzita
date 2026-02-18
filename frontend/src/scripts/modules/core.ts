// Object.entries type
type Entries<T extends Record<string, unknown>> = {
  readonly [key in keyof T]: [key, T[key]];
}[keyof T][];

// extract object entries, correctly typed
export const getObjectEntries = <T extends Record<string, unknown>>(
  obj: T,
): Entries<T> => {
  return Object.entries(obj) as Entries<T>;
};
