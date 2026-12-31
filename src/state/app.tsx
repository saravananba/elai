import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { itemById, type MenuItem } from '@/data/menu';
import { partners } from '@/data/partners';
import { cleanPhone, hashPassword, newId, type SignUpInput, type User } from '@/lib/auth';
import { cancelOrderUpdates, scheduleOrderUpdates } from '@/lib/notify';
import { billFor, progressOf, type Order, type PaymentMethod } from '@/lib/order';

type Cart = Record<string, number>;
type Db = { users: User[]; sessionId: string | null; carts: Record<string, Cart>; orders: Order[] };
export type CartLine = MenuItem & { qty: number };

const KEY = 'elai.v1';
const MAX_QTY = 20;
const emptyDb: Db = { users: [], sessionId: null, carts: {}, orders: [] };

function useAppValue() {
  const [db, setDb] = useState<Db>(emptyDb);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => { if (raw) setDb({ ...emptyDb, ...JSON.parse(raw) }); })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(db)).catch(() => {});
  }, [db, ready]);

  const user = db.users.find((u) => u.id === db.sessionId) ?? null;
  const cart = (user && db.carts[user.id]) || {};
  const lines: CartLine[] = Object.entries(cart).flatMap(([id, qty]) => {
    const item = itemById(id);
    return item ? [{ ...item, qty }] : [];
  });
  const orders = user ? db.orders.filter((o) => o.userId === user.id) : [];

  const setCart = (change: (c: Cart) => Cart) => {
    if (!user) return;
    setDb((d) => ({ ...d, carts: { ...d.carts, [user.id]: change(d.carts[user.id] ?? {}) } }));
  };

  return {
    ready, user, cart, lines, orders,
    count: lines.reduce((n, l) => n + l.qty, 0),
    bill: billFor(lines),

    /** Returns an error message, or null when it worked. */
    async signUp(input: SignUpInput): Promise<string | null> {
      const phone = cleanPhone(input.phone);
      const email = input.email.trim().toLowerCase();
      if (db.users.some((u) => u.phone === phone || u.email === email)) {
        return 'An account with this mobile number or email already exists. Log in instead.';
      }
      const salt = newId();
      const created: User = {
        id: newId(), name: input.name.trim(), phone, email, address: input.address.trim(),
        salt, hash: await hashPassword(input.password, salt),
      };
      setDb((d) => ({ ...d, users: [...d.users, created], sessionId: created.id }));
      return null;
    },

    async logIn(login: string, password: string): Promise<string | null> {
      const text = login.trim().toLowerCase();
      const found = db.users.find((u) => (text.includes('@') ? u.email === text : u.phone === cleanPhone(text)));
      if (!found || (await hashPassword(password, found.salt)) !== found.hash) {
        return 'That login and password don’t match an account on this phone.';
      }
      setDb((d) => ({ ...d, sessionId: found.id }));
      return null;
    },

    logOut() {
      void cancelOrderUpdates();
      setDb((d) => ({ ...d, sessionId: null }));
    },

    setAddress(address: string) {
      setDb((d) => ({ ...d, users: d.users.map((u) => (u.id === d.sessionId ? { ...u, address: address.trim() } : u)) }));
    },

    changeQty(id: string, by: number) {
      setCart((c) => {
        const qty = Math.min(MAX_QTY, (c[id] ?? 0) + by);
        const next = { ...c, [id]: qty };
        if (qty <= 0) delete next[id];
        return next;
      });
    },

    reorder(order: Order) {
      setCart(() => Object.fromEntries(order.lines.map((l) => [l.id, l.qty])));
    },

    placeOrder(method: PaymentMethod, paymentRef: string | null): Order {
      if (!user) throw new Error('Not logged in');
      const placedAt = Date.now();
      const order: Order = {
        id: `EL${placedAt.toString().slice(-7)}`,
        userId: user.id,
        lines: lines.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
        bill: billFor(lines),
        method, paymentRef, placedAt,
        address: user.address,
        partnerId: partners[db.orders.length % partners.length].id,
      };
      setDb((d) => ({ ...d, orders: [order, ...d.orders], carts: { ...d.carts, [user.id]: {} } }));
      void scheduleOrderUpdates(order);
      return order;
    },
  };
}

const Ctx = createContext<ReturnType<typeof useAppValue> | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useAppValue()}>{children}</Ctx.Provider>;
}

export function useApp() {
  const value = useContext(Ctx);
  if (!value) throw new Error('useApp needs AppProvider');
  return value;
}

/** The current time, refreshed every second until every given order is delivered. */
export function useNow(orders: Order[]) {
  const [now, setNow] = useState(Date.now);
  const active = orders.some((o) => !progressOf(o, now).done);
  // A new order was placed after `now` was last read, so it counts as active straight away.
  useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [active]);
  return now;
}
