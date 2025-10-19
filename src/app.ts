import '@/utils/cache';
import keys from '@/config/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import connectMongoDB from '@/db/mongo';
import cookieSession from 'cookie-session';
import passport from 'passport';

// routes
import routes from './routes/index';

await connectMongoDB();

const app = express();

app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  }),
);

app.use(
  cookieSession({
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    keys: [keys.cookieKey],
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.use(morgan('dev'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static('public'));

app.use(`/api/v1`, routes);

export default app;
