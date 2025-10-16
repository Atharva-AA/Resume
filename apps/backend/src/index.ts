import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import session from 'express-session';
import passport, { setupPassport } from './middleware/passport';
import { authRouter } from './routes/auth';
import { dataRouter } from './routes/data';
import { analyticsRouter } from './routes/analytics';
import { chatRouter } from './routes/chat';
import { plaidRouter } from './routes/plaid';

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());
app.use(
  session({
    secret: process.env.JWT_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
  })
);
setupPassport();
app.use(passport.initialize());
app.use(passport.session());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRouter);
app.use('/api/data', dataRouter);
app.use('/api/chat', chatRouter);
app.use('/api/plaid', plaidRouter);
app.use('/api/analytics', analyticsRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend listening on ${port}`);
});
