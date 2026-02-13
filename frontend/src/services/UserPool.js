import { CognitoUserPool } from 'amazon-cognito-identity-js';
import { isDevelopment } from './DevService';

const poolData = isDevelopment() ? {
    UserPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID_DEV,
    ClientId: import.meta.env.VITE_COGNITO_CLIENT_ID_DEV,
} : {
    UserPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID_PROD,
    ClientId: import.meta.env.VITE_COGNITO_CLIENT_ID_PROD,
}

export const TempUser = {
    email: 'will.p.schlach@gmail.com',
    password: 'Password123!',
}

export default new CognitoUserPool(poolData);