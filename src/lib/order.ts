import { partnerById } from '@/data/partners';

export type OrderLine = { id: string; name: string; price: number; qty: number };
export type PaymentMethod = 'upi' | 'card' | 'cash';

export type Order = {
  id: string;
  userId: string;
  lines: OrderLine[];
  bill: Bill;
  method: PaymentMethod;
  paymentRef: string | null;
  address: string;
  partnerId: string;
  placedAt: number;
};

export type Bill = { items: number; delivery: number; gst: number; total: number };

export const FREE_DELIVERY_FROM = 299;

export function billFor(lines: { price: number; qty: number }[]): Bill {
  const items = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const delivery = items === 0 || items >= FREE_DELIVERY_FROM ? 0 : 30;
  const gst = Math.round(items * 0.05);
  return { items, delivery, gst, total: items + delivery + gst };
}

/**
 * The demo delivery runs this many times faster than real life, so a
 * 30-minute delivery finishes in two minutes.
 */
export const DEMO_SPEED = Number(process.env.EXPO_PUBLIC_DEMO_SPEED) || 15;
export const DELIVERY_MINUTES = 30;

export type StageKey = 'placed' | 'cooking' | 'assigned' | 'picked' | 'nearby' | 'delivered';

/** `at` is minutes after the order was placed. */
export const stages: { key: StageKey; at: number; title: string }[] = [
  { key: 'placed', at: 0, title: 'Order confirmed' },
  { key: 'cooking', at: 2, title: 'Kitchen is cooking' },
  { key: 'assigned', at: 5, title: 'Delivery partner assigned' },
  { key: 'picked', at: 14, title: 'Food picked up' },
  { key: 'nearby', at: 25, title: 'Almost at your door' },
  { key: 'delivered', at: DELIVERY_MINUTES, title: 'Delivered' },
];

export function stageMessage(key: StageKey, order: Order): string {
  const p = partnerById(order.partnerId);
  const first = p.name.split(' ')[0];
  switch (key) {
    case 'placed': return `The kitchen has your order ${order.id}.`;
    case 'cooking': return 'Your food is being made fresh.';
    case 'assigned': return `${p.name} will bring your food. ${p.vehicle}, ${p.plate}.`;
    case 'picked': return `${first}: I have your food and I'm on my way.`;
    case 'nearby': return `${first}: I'm about 5 minutes away.`;
    case 'delivered': return `${first}: Your food is delivered. Enjoy your meal!`;
  }
}

/** Status is worked out from the clock, so it stays right after the app is closed. */
export function progressOf(order: Order, now: number) {
  const minutes = Math.max(0, ((now - order.placedAt) / 60000) * DEMO_SPEED);
  let index = 0;
  stages.forEach((s, i) => { if (minutes >= s.at) index = i; });
  const picked = stages.find((s) => s.key === 'picked')!.at;
  return {
    index,
    stage: stages[index],
    minutesLeft: Math.max(0, Math.ceil(DELIVERY_MINUTES - minutes)),
    /** 0 at the kitchen, 1 at the door. */
    ride: Math.min(1, Math.max(0, (minutes - picked) / (DELIVERY_MINUTES - picked))),
    hasPartner: minutes >= stages.find((s) => s.key === 'assigned')!.at,
    done: minutes >= DELIVERY_MINUTES,
  };
}
