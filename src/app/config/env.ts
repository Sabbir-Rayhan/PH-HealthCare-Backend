import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  NODE_ENV: string;
  PORT: string;
  DATABASE_URL: string;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL: string;
  ACCESS_TOKEN_SECRET: string;
  REFRESH_TOKEN_SECRET: string;
  ACCESS_TOKEN_EXPIRES_IN: string;
  REFRESH_TOKEN_EXPIRES_IN: string;
  BETTER_AUTH_ACCESS_TOKEN_EXPIRES_IN: string;
  BETTER_AUTH_SESSION_TOKEN_UPDATE_AGE: string;
}

const loadEnvVariables = (): EnvConfig => {

    const requiredEnvVars = ['NODE_ENV', 'PORT', 'DATABASE_URL', 'BETTER_AUTH_SECRET', 'BETTER_AUTH_URL', 'ACCESS_TOKEN_SECRET', 'REFRESH_TOKEN_SECRET', 'ACCESS_TOKEN_EXPIRES_IN', 'REFRESH_TOKEN_EXPIRES_IN','BETTER_AUTH_ACCESS_TOKEN_EXPIRES_IN','BETTER_AUTH_SESSION_TOKEN_UPDATE_AGE'];

    requiredEnvVars.forEach((varName) => {
        if (!process.env[varName]) {
            console.warn(`Warning: Environment variable ${varName} is not set in .env file.`);
        }
    })

    return {
        NODE_ENV: process.env.NODE_ENV || 'development',
        PORT: process.env.PORT || '5000',
        DATABASE_URL: process.env.DATABASE_URL || '',
        BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET || '',
        BETTER_AUTH_URL: process.env.BETTER_AUTH_URL || '',
        ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET || '',
        REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET || '',
        ACCESS_TOKEN_EXPIRES_IN: process.env.ACCESS_TOKEN_EXPIRES_IN || '1d',
        REFRESH_TOKEN_EXPIRES_IN: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d',
        BETTER_AUTH_ACCESS_TOKEN_EXPIRES_IN: process.env.BETTER_AUTH_ACCESS_TOKEN_EXPIRES_IN || '1d',
        BETTER_AUTH_SESSION_TOKEN_UPDATE_AGE: process.env.BETTER_AUTH_SESSION_TOKEN_UPDATE_AGE || '1d',
    };
}

export const envVars = loadEnvVariables();