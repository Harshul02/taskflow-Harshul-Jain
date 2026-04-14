const knex = require('knex');
const config = require('../../knexfile');

const db = knex(config.development);

const connectWithRetry = async (retries = 5, delay = 3000) => {
  while (retries) {
    try {
      await db.raw('SELECT 1');
      console.log('✅ Database connected');
      break;
    } catch (err) {
      console.log(`❌ DB connection failed. Retries left: ${retries}`);
      retries -= 1;
      await new Promise((res) => setTimeout(res, delay));
    }
  }

  if (!retries) {
    console.error('❌ Could not connect to DB. Exiting...');
    process.exit(1);
  }
};

module.exports = { db, connectWithRetry };