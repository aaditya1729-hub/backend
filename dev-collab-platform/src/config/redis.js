import Redis from 'ioredis';
import { env } from './env.js';

export const redis = new Redis(env.redisUrl, {
	retryStrategy(times) {
		return Math.min(times * 50, 2000);
	},
});

redis.on('error', (err) => {
	console.error('Redis error', err);
});