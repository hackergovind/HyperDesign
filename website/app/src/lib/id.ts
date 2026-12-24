export const uid = (prefix: string, randLen = 4) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 2 + randLen)}`;
