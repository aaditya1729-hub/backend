import dotenv from 'dotenv';

dotenv.config();

const getEnv = (key, fallback) => {
	const value = process.env[key];
	if (value === undefined || value === '') {
		if (fallback !== undefined) return fallback;
		throw new Error(`Missing required env var: ${key}`);
	}
	return value;
};

export const env = {
	nodeEnv: getEnv('NODE_ENV', 'development'),
	port: parseInt(getEnv('PORT', '3000'), 10),
	databaseUrl: getEnv('DATABASE_URL'),
	jwtSecret: getEnv('JWT_SECRET'),
	redisUrl: getEnv('REDIS_URL', 'redis://localhost:6379'),
};