import { CognitoUserPool } from 'amazon-cognito-identity-js';
import { getCognitoConfig } from '../config/cognito';

const cfg = getCognitoConfig()
const poolData = cfg.configured ? {
    UserPoolId: cfg.userPoolId,
    ClientId: cfg.clientId,
} : null

export const TempUser = {
    email: import.meta.env.VITE_TEST_USER_EMAIL || '',
    password: import.meta.env.VITE_TEST_USER_PASSWORD || '',
}

const fallbackPool = {
    getCurrentUser: () => null,
}

export default poolData ? new CognitoUserPool(poolData) : fallbackPool;