require('dotenv').config();
const app = require('./app');
const { connectWithRetry } = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectWithRetry();

  const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });

  process.on('SIGTERM', () => {
    server.close(() => {
      console.log('Process terminated');
    });
  });
};

startServer();