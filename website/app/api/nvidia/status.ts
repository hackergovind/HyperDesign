import { createNvidiaStatusHandler } from '../../server/nvidia.js';

export default createNvidiaStatusHandler(process.env);
