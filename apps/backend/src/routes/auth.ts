import { Router } from 'express';
import passport, { issueJwtForUser } from '../middleware/passport';
import { getPrisma } from '../utils/prisma';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { z } from 'zod';

export const authRouter = Router();

// Simple email/password stub with JWT; OAuth added later
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
const prisma = getPrisma();

authRouter.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid input' });
  const { email } = parsed.data;
  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({ data: { email } });
  }
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, email: user.email } });
});

authRouter.post('/register', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid input' });
  const { email } = parsed.data;
  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({ data: { email } });
  }
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: user.id, email: user.email } });
});

// Example AES-256-GCM encrypt/decrypt utilities
function encrypt(plainText: string): { iv: string; authTag: string; cipherText: string } {
  const keyHex = process.env.AES_SECRET_KEY || crypto.randomBytes(32).toString('hex');
  const key = Buffer.from(keyHex, 'hex');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return { iv: iv.toString('hex'), authTag: authTag.toString('hex'), cipherText: encrypted.toString('hex') };
}

function decrypt(ivHex: string, authTagHex: string, cipherTextHex: string): string {
  const keyHex = process.env.AES_SECRET_KEY || crypto.randomBytes(32).toString('hex');
  const key = Buffer.from(keyHex, 'hex');
  const iv = Buffer.from(ivHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);
  const decrypted = Buffer.concat([decipher.update(Buffer.from(cipherTextHex, 'hex')), decipher.final()]);
  return decrypted.toString('utf8');
}

authRouter.get('/crypto/selftest', (_req, res) => {
  const sample = 'hello world';
  const enc = encrypt(sample);
  const dec = decrypt(enc.iv, enc.authTag, enc.cipherText);
  res.json({ ok: dec === sample });
});

// Google OAuth
authRouter.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

authRouter.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    const user = (req as any).user;
    const token = issueJwtForUser(user?.id);
    res.redirect(`/auth/success?token=${token}`);
  }
);
