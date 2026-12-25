import { createNvidiaStatusHandler } from '../../website/app/server/nvidia.js';

export default createNvidiaStatusHandler(process.env);
