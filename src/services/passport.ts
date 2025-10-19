import { OAuth2Strategy } from 'passport-google-oauth';
import keys from '@/config/config';
import User from '@/models/user';

const googleStrategy = new OAuth2Strategy(
  {
    clientID: keys.googleClientID,
    clientSecret: keys.googleClientSecret,
    callbackURL: keys.googleAuthCallback,
  },
  async function (accessToken, refreshToken, profile, done) {
    try {
    } catch (error) {
      done(error);
    }
  },
);
