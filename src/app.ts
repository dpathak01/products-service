import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';

import routes from './routes.js';
import { rateLimiter } from './middlewares/rateLimit.middleware.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.js';



export const app = express();

/* Core middleware */
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(rateLimiter);


/* Swagger */
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/* ✅ Health check (ADD THIS) */
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime()
  });
});

/* API routes */
app.use('/api', routes);

/* Error handler (last) */
app.use(errorMiddleware);
