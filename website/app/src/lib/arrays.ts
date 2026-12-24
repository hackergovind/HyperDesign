export const toggleInArray = <T,>(arr: T[], val: T): T[] =>
  arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];

export const unique = <T,>(items: T[]): T[] => Array.from(new Set(items));
