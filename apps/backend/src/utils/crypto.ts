import crypto from 'crypto';

export function encryptAesGcm(plainText: string): { iv: string; authTag: string; cipherText: string } {
  const keyHex = process.env.AES_SECRET_KEY || crypto.randomBytes(32).toString('hex');
  const key = Buffer.from(keyHex, 'hex');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return { iv: iv.toString('hex'), authTag: authTag.toString('hex'), cipherText: encrypted.toString('hex') };
}

export function decryptAesGcm(ivHex: string, authTagHex: string, cipherTextHex: string): string {
  const keyHex = process.env.AES_SECRET_KEY || crypto.randomBytes(32).toString('hex');
  const key = Buffer.from(keyHex, 'hex');
  const iv = Buffer.from(ivHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);
  const decrypted = Buffer.concat([decipher.update(Buffer.from(cipherTextHex, 'hex')), decipher.final()]);
  return decrypted.toString('utf8');
}
