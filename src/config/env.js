const dotenv = require('dotenv');

dotenv.config();

const required = ['DATABASE_URL'];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  // eslint-disable-next-line no-console
  console.warn(`Missing required env vars: ${missing.join(', ')}`);
}

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  databaseUrl: process.env.DATABASE_URL,
  frontendOrigins: process.env.FRONTEND_ORIGINS || '*',
};
