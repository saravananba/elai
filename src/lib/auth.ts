import * as Crypto from 'expo-crypto';

/**
 * DEMO ACCOUNTS: they live only on this phone. For a real launch, move sign up
 * and log in to a server (or a service such as Firebase Auth) with mobile OTP.
 */
export type User = {
  id: string; name: string; phone: string; email: string; address: string; salt: string; hash: string;
};
export type SignUpInput = { name: string; phone: string; email: string; address: string; password: string };
export type SignUpErrors = Partial<Record<keyof SignUpInput, string>>;

export const hashPassword = (password: string, salt: string) =>
  Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${salt}:${password}`);

export const newId = () => Crypto.randomUUID();

/** Keeps the last ten digits, so +91 98765 43210 and 9876543210 match. */
export const cleanPhone = (s: string) => s.replace(/\D/g, '').slice(-10);

export function validateSignUp(i: SignUpInput): SignUpErrors {
  const e: SignUpErrors = {};
  if (i.name.trim().length < 2) e.name = 'Enter your name';
  if (!/^[6-9]\d{9}$/.test(cleanPhone(i.phone))) e.phone = 'Enter a 10-digit mobile number';
  if (!/^\S+@\S+\.\S{2,}$/.test(i.email.trim())) e.email = 'Enter an email like name@example.com';
  if (i.address.trim().length < 10) e.address = 'Enter your full delivery address';
  if (i.password.length < 8) e.password = 'Use at least 8 characters';
  return e;
}
