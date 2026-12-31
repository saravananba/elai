import { router } from 'expo-router';
import { View } from 'react-native';

import { Button, Empty, Screen, T } from '@/components/ui';
import { progressOf } from '@/lib/order';
import { useApp, useNow } from '@/state/app';
import { color, rupees } from '@/theme';

export default function Orders() {
  const { orders, reorder } = useApp();
  const now = useNow(orders);
  return (
    <Screen top>
      <T v="title">Your orders</T>
      {orders.length === 0 ? (
        <Empty title="No orders yet" text="Your orders and their delivery updates will show here."
          action={<Button label="See the menu" onPress={() => router.navigate('/')} />} />
      ) : null}
      {orders.map((o) => {
        const p = progressOf(o, now);
        return (
          <View key={o.id} style={{ gap: 6, paddingBottom: 18, borderBottomWidth: 1, borderColor: color.line }}>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <T v="heading" style={{ flex: 1 }} tint={p.done ? color.ink : color.leaf}>{p.stage.title}</T>
              <T v="heading">{rupees(o.bill.total)}</T>
            </View>
            <T>{o.lines.map((l) => `${l.qty} × ${l.name}`).join(', ')}</T>
            <T v="small">
              {new Date(o.placedAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}, order {o.id}
            </T>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
              <Button style={{ flex: 1 }} kind={p.done ? 'quiet' : 'main'} label={p.done ? 'View details' : 'Track order'} onPress={() => router.push(`/track/${o.id}`)} />
              <Button style={{ flex: 1 }} kind="quiet" label="Order again" onPress={() => { reorder(o); router.push('/cart'); }} />
            </View>
          </View>
        );
      })}
    </Screen>
  );
}
