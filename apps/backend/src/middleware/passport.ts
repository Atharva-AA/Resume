import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import jwt from 'jsonwebtoken';
import { getPrisma } from '../utils/prisma';

const prisma = getPrisma();

export function setupPassport() {
  const clientID = process.env.GOOGLE_CLIENT_ID || '';
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET || '';
  const callbackURL = process.env.GOOGLE_CALLBACK_URL || 'http://localhost:4000/api/auth/google/callback';

  if (!clientID || !clientSecret) {
    // Strategy not configured without creds
    return;
  }

  passport.use(
    new GoogleStrategy(
      { clientID, clientSecret, callbackURL },
      async (_accessToken, _refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value;
          if (!email) return done(new Error('Email required'));
          let user = await prisma.user.findUnique({ where: { email } });
          if (!user) {
            user = await prisma.user.create({ data: { email, name: profile.displayName || null } });
          }
          return done(null, { id: user.id, email: user.email });
        } catch (e) {
          return done(e as Error);
        }
      }
    )
  );

  passport.serializeUser((user: any, done) => done(null, user));
  passport.deserializeUser((obj: any, done) => done(null, obj));
}

export function issueJwtForUser(sub: string) {
  return jwt.sign({ sub }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
}

export default passport;
