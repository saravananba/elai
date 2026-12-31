# Elai

A South Indian food ordering app for Android and iPhone, built with Expo (React Native) and TypeScript.

Sign up, pick dishes, pay, then follow the delivery partner to your door.

## Run it on your phone

1. Install Node.js 22 on your computer and the **Expo Go** app on your phone.
2. In this folder, run:

   ```bash
   npm install
   npx expo start
   ```

3. Scan the QR code with Expo Go (Android) or the Camera app (iPhone).

## Build an Android APK

Needs a free Expo account. Change `com.example.elai` in `app.json` to your own app ID first.

```bash
npx eas-cli@latest build --platform android --profile preview
```

## Try the payment screen

| Method | Use | Result |
| --- | --- | --- |
| UPI | `demo@upi` | Paid |
| UPI | `fail@upi` | Declined |
| Card | `4111 1111 1111 1111`, any future date, any CVV | Paid |
| Card | `4000 0000 0000 0002`, any future date, any CVV | Declined |
| Cash on delivery | nothing | Order placed |

## What is a demo, and where to replace it

| Part | Now | For launch |
| --- | --- | --- |
| Accounts | Saved only on the phone (`src/lib/auth.ts`) | A server with mobile OTP |
| Payment | No money moves (`src/lib/payment.ts`) | A payment gateway such as Razorpay, verified on your server |
| Orders | Saved only on the phone (`src/state/app.tsx`) | A server and database that also check prices |
| Delivery partners | Three samples (`src/data/partners.ts`) | Your delivery service |
| Tracking | A timer, 15 times faster than real time (`src/lib/order.ts`) | Live status and GPS from the partner's app |
| Notifications | Scheduled on the phone (`src/lib/notify.ts`) | Push messages from your server |

Dishes and prices are in `src/data/menu.ts`. Delivery fee, free delivery limit and GST are in `src/lib/order.ts`; check the tax rate that applies to you.

Set `EXPO_PUBLIC_DEMO_SPEED=1` to run deliveries in real time.
