import { createNvidiaChatHandler } from '../../website/app/server/nvidia.js';

export const config = {
  maxDuration: 60,
};

export default createNvidiaChatHandler(process.env);
