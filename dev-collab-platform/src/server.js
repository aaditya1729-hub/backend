import { env } from './config/env.js';
import { pool } from './config/db.js';
import { redis } from './config/redis.js';
import app from './app.js';

const start = async () => {
	try {
		await pool.query('SELECT 1');
		await redis.ping();
		app.listen(env.port, () => {
			console.log(`Server listening on http://localhost:${env.port}`);
		});
	} catch (err) {
		console.error('Startup failed', err);
		process.exit(1);
	}
};

start();