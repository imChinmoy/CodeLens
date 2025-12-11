import express from 'express';
import cors from 'cors';
import { logger } from './config/logger.js';
import analyzeRoutes from './routes/analyze.routes.js';
import chatRoutes from './routes/chat.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ status: 'Backend is running 🚀' });
});
app.use('/api/analyze', analyzeRoutes);
app.use('/api/chat', chatRoutes);

export default app;
