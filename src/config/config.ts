import dotenv from 'dotenv';
dotenv.config({ path: process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development' });

interface Config {
  cookieKey: string;
  mongoURI: string;
  googleClientID: string;
  googleClientSecret: string;
  googleAuthCallback: string;
}

const keys: Config = {
  cookieKey: process.env.COOKIE_KEY || 'default',
  mongoURI: process.env.MONGO_URI as string,
  googleClientID: process.env.GOOGLE_CLIENT_ID as string,
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
  googleAuthCallback: process.env.GOOGLE_AUTH_CALLBACK_URL || 'http://localhost:5000/auth/google/callback',
};

export default keys;
