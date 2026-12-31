import type { PaymentMethod } from './order';

export type PaymentDetails = { upi: string; card: string; expiry: string; cvv: string; holder: string };
export type PaymentResult = { ok: true; ref: string | null } | { ok: false; reason: string };
export type FieldErrors = Partial<Record<keyof PaymentDetails, string>>;

/** Use these to see what a declined payment looks like. */
export const DECLINE_UPI = 'fail@upi';
export const DECLINE_CARD = '4000000000000002';

const digits = (s: string) => s.replace(/\D/g, '');

function passesLuhn(card: string) {
  let sum = 0;
  [...card].reverse().forEach((ch, i) => {
    let d = Number(ch);
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
  });
  return sum % 10 === 0;
}

export function validatePayment(method: PaymentMethod, d: PaymentDetails, today = new Date()): FieldErrors {
  const e: FieldErrors = {};
  if (method === 'upi' && !/^[\w.-]{2,}@[a-z][a-z0-9]{1,}$/i.test(d.upi.trim())) {
    e.upi = 'Enter a UPI ID like name@bank';
  }
  if (method === 'card') {
    const card = digits(d.card);
    if (card.length < 13 || card.length > 19 || !passesLuhn(card)) e.card = 'Check the card number';
    const [, mm, yy] = d.expiry.match(/^(\d{2})\/(\d{2})$/) ?? [];
    const month = Number(mm);
    if (!mm || month < 1 || month > 12) e.expiry = 'Use MM/YY';
    // new Date(y, m, 1) with a 1-based month is the first day after the card expires.
    else if (new Date(2000 + Number(yy), month, 1) <= today) e.expiry = 'This card has expired';
    if (!/^\d{3,4}$/.test(d.cvv)) e.cvv = '3 or 4 digits';
    if (!d.holder.trim()) e.holder = 'Enter the name on the card';
  }
  return e;
}

/**
 * DEMO GATEWAY: nothing is charged and nothing is sent anywhere.
 *
 * To take real money, replace the body with your payment provider's checkout:
 *   1. your server creates the payment, working out the price itself
 *   2. the provider's own screen collects the UPI ID or card
 *   3. your server verifies the provider's signature before confirming the order
 */
export async function pay(method: PaymentMethod, d: PaymentDetails): Promise<PaymentResult> {
  if (method === 'cash') return { ok: true, ref: null };
  await new Promise((r) => setTimeout(r, 1800));
  if (method === 'upi' && d.upi.trim().toLowerCase() === DECLINE_UPI) {
    return { ok: false, reason: 'Your UPI app declined this payment. No money was taken. Try again or choose another way to pay.' };
  }
  if (method === 'card' && digits(d.card) === DECLINE_CARD) {
    return { ok: false, reason: 'Your bank declined this card. No money was taken. Try another card or pay with UPI.' };
  }
  return { ok: true, ref: `DEMO${Date.now().toString(36).toUpperCase()}` };
}

export const formatCard = (s: string) => digits(s).slice(0, 19).replace(/(.{4})(?=.)/g, '$1 ');
export const formatExpiry = (s: string) => {
  const d = digits(s).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
