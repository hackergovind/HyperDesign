import { createAuthHandler } from '../../../website/app/server/auth.js';

export default createAuthHandler(process.env, '/signup/request-otp');
