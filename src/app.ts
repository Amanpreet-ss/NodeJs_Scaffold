import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import userRoutes from './routes/user.routes';
import { errorHandler } from './middlewares/errorHandler';
import { requestLogger } from './middlewares/requestLogger';
import { verify } from './middlewares/verifyAuth';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(requestLogger);

// Routes
app.use('/user', verify, userRoutes);
//for adding mutiple route you can add like this
// app.use('/product', verify, productRoutes);

// Error handling
app.use(errorHandler);

export default app;
