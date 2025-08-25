
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { connectDB } from './db.js';
import { config } from './config.js';
import authRoutes from './routes/authRoutes.js';
import postRoutes from './routes/postRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// Middleware
app.use(morgan('dev'));
app.use(express.json({ limit: '1mb' }));
app.use(cors({ origin: config.clientOrigin, credentials: true }));

// Health check
app.get('/', (req, res) => res.send('Mini Blog API is running'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

// 404 + Error handlers
app.use(notFound);
app.use(errorHandler);

// Start server
await connectDB();
app.listen(config.port, () => {
  console.log(`🚀 API on http://localhost:${config.port}`);
});
