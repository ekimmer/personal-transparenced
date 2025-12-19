/**
 * Modules
 * 
 * @module modules
 */

import * as authModule from './auth/index.js';
import * as usersModule from './users/index.js';
import * as paymentsModule from './payments/index.js';

export const auth = authModule;
export const users = usersModule;
export const payments = paymentsModule;

