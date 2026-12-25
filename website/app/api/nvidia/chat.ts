import { createNvidiaChatHandler } from '../../server/nvidia.js';

export const config = {
  maxDuration: 60,
};

export default createNvidiaChatHandler(process.env);
