import { createApp } from './app.js';
import { connectDB } from './config/database.js';
import { ENV } from './config/env.js';

const startServer = async () => {
  try {
    await connectDB();

    const app = createApp();
    const port = ENV.PORT;

    app.listen(port, () => {
      console.log(`[Server] Savorly backend listening on http://localhost:${port}`);
      console.log(`[Server] Environment: ${ENV.NODE_ENV}`);
    });
  } catch (error) {
    console.error('[Server] Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
