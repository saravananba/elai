import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, Modal, Pressable, StyleSheet, View } from 'react-native';

import { Button, Empty, Field, Icon, Notice, Screen, T, type IconName } from '@/components/ui';
import type { PaymentMethod } from '@/lib/order';
import { formatCard, formatExpiry, pay, validatePayment, type FieldErrors, type PaymentDetails } from '@/lib/payment';
import { useApp } from '@/state/app';
import { color, rupees } from '@/theme';

const methods: { key: PaymentMethod; label: string; note: string; icon: IconName }[] = [
  { key: 'upi', label: 'UPI', note: 'Pay from any UPI app', icon: 'phone-portrait' },
  { key: 'card', label: 'Credit or debit card', note: 'Visa, Mastercard, RuPay', icon: 'card' },
  { key: 'cash', label: 'Cash on delivery', note: 'Pay your delivery partner', icon: 'cash' },
];

export default function Payment() {
  const { bill, count, placeOrder } = useApp();
  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [form, setForm] = useState<PaymentDetails>({ upi: '', card: '', expiry: '', cvv: '', holder: '' });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [declined, setDeclined] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const started = useRef(false);

  const bind = (key: keyof PaymentDetails, format = (t: string) => t) => ({
    value: form[key], error: errors[key],
    onChangeText: (t: string) => { setForm((f) => ({ ...f, [key]: format(t) })); setErrors((e) => ({ ...e, [key]: undefined })); },
  });

  const submit = async () => {
    const found = validatePayment(method, form);
    setErrors(found);
    setDeclined(null);
    if (Object.keys(found).length || started.current) return;
    started.current = true; // one tap, one payment
    setBusy(true);
    const result = await pay(method, form).catch(() => ({ ok: false as const, reason: 'The payment didn’t go through. Try again.' }));
    setBusy(false);
    if (!result.ok) {
      started.current = false;
      return setDeclined(result.reason);
    }
    const order = placeOrder(method, result.ref);
    router.dismissTo('/');
    router.push(`/success/${order.id}`);
  };

  if (!count) {
    return <Screen><Empty title="Nothing to pay for" text="Your cart is empty." action={<Button label="See the menu" onPress={() => router.dismissTo('/')} />} /></Screen>;
  }
  return (
    <Screen footer={<Button label={method === 'cash' ? `Place order, ${rupees(bill.total)}` : `Pay ${rupees(bill.total)}`} onPress={submit} busy={busy} />}>
      {declined ? <Notice bad text={declined} /> : null}
      <Notice text="Demo payment. No money is taken, so please don’t enter a real card or UPI ID." />
      <View accessibilityRole="radiogroup" style={{ gap: 10 }}>
        {methods.map((m) => {
          const on = m.key === method;
          return (
            <Pressable key={m.key} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={m.label}
              onPress={() => { setMethod(m.key); setErrors({}); setDeclined(null); }} style={[s.method, on && s.on]}>
              <Icon name={m.icon} size={24} tint={color.leaf} />
              <View style={{ flex: 1 }}>
                <T v="strong">{m.label}</T>
                <T v="small">{m.note}</T>
              </View>
              <Icon name={on ? 'radio-button-on' : 'radio-button-off'} tint={on ? color.leaf : color.mute} />
            </Pressable>
          );
        })}
      </View>
      {method === 'upi' ? (
        <>
          <Field label="UPI ID" placeholder="demo@upi" autoCapitalize="none" autoCorrect={false} keyboardType="email-address" {...bind('upi')} />
          <T v="small">Try demo@upi to pay, or fail@upi to see a declined payment.</T>
        </>
      ) : null}
      {method === 'card' ? (
        <>
          <Field label="Card number" placeholder="4111 1111 1111 1111" keyboardType="number-pad" autoComplete="off" {...bind('card', formatCard)} />
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Field style={{ flex: 1, minWidth: 0 }} label="Expiry" placeholder="MM/YY" keyboardType="number-pad" autoComplete="off" {...bind('expiry', formatExpiry)} />
            <Field style={{ flex: 1, minWidth: 0 }} label="CVV" placeholder="123" secureTextEntry keyboardType="number-pad" maxLength={4} autoComplete="off" {...bind('cvv')} />
          </View>
          <Field label="Name on card" autoComplete="off" {...bind('holder')} />
          <T v="small">Test card: 4111 1111 1111 1111, any future date, any CVV.</T>
        </>
      ) : null}
      {method === 'cash' ? <T>Keep {rupees(bill.total)} ready for your delivery partner.</T> : null}

      <Modal visible={busy} transparent animationType="fade" onRequestClose={() => {}}>
        <View style={s.shade}>
          <View style={s.sheet}>
            <ActivityIndicator size="large" color={color.leaf} />
            <T v="heading">Processing payment</T>
            <T v="small">Please keep the app open.</T>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const s = StyleSheet.create({
  method: { flexDirection: 'row', gap: 14, alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1.5, borderColor: color.line },
  on: { borderColor: color.leaf, backgroundColor: color.tint },
  shade: { flex: 1, backgroundColor: 'rgba(14,63,39,0.6)', alignItems: 'center', justifyContent: 'center', padding: 32 },
  sheet: { backgroundColor: color.white, borderRadius: 20, padding: 28, alignItems: 'center', gap: 8, width: '100%', maxWidth: 320 },
});
