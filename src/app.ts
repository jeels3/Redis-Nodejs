import express, { Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';

import { config } from './config/env.js';
import connectDB from './config/db.js';
import { connectRedis } from './config/redis.js';
import { logger } from './utils/logger.js';

import healthRouter from './routes/health.js';
import authRouter from './routes/auth.js';
import urlRouter from './routes/url.js';
import debugRouter from './routes/debug.js';
import redirectRouter from './routes/redirect.js';
import swaggerUi from 'swagger-ui-express';
import { swaggerDocument } from './config/swagger.js';
import { errorHandler } from './middleware/errorHandler.js';

const app: Application = express();

// Security Headers
app.use(helmet());

// CORS Configuration
app.use(cors());

// Request Parsing with Limit Control
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Route Registration
app.use('/', healthRouter);
app.use('/auth', authRouter);
app.use('/url', urlRouter);
app.use('/debug', debugRouter);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/', redirectRouter);

// Global Error Handler (must be registered last)
app.use(errorHandler);

const startServer = async (): Promise<void> => {
  // Connect Databases
  await connectDB();
  await connectRedis();

  app.listen(config.PORT, () => {
    logger.info(`Server is running in ${config.NODE_ENV} mode on port ${config.PORT}`);
  });
};

startServer();

export default app;
