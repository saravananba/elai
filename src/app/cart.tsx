import { router } from 'expo-router';
import { View } from 'react-native';

import { BillView } from '@/components/BillView';
import { FoodArt } from '@/components/FoodArt';
import { QtyButton } from '@/components/QtyButton';
import { Button, Empty, Notice, Screen, T } from '@/components/ui';
import { FREE_DELIVERY_FROM } from '@/lib/order';
import { useApp } from '@/state/app';
import { rupees } from '@/theme';

export default function Cart() {
  const { lines, bill, user } = useApp();
  if (!lines.length) {
    return (
      <Screen>
        <Empty title="Your cart is empty" text="Add a few dishes and they will show here."
          action={<Button label="See the menu" onPress={() => router.dismissTo('/')} />} />
      </Screen>
    );
  }
  return (
    <Screen footer={<Button label={`Go to payment, ${rupees(bill.total)}`} onPress={() => router.push('/payment')} />}>
      {lines.map((l) => (
        <View key={l.id} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          <FoodArt kind={l.id} width={64} />
          <View style={{ flex: 1 }}>
            <T v="strong">{l.name}</T>
            <T v="small">{rupees(l.price * l.qty)}</T>
          </View>
          <QtyButton id={l.id} name={l.name} />
        </View>
      ))}
      {bill.delivery ? <Notice text={`Add ${rupees(FREE_DELIVERY_FROM - bill.items)} more for free delivery.`} /> : null}
      <View>
        <T v="heading">Deliver to</T>
        <T>{user?.address}</T>
        <Button kind="quiet" label="Change address" style={{ marginTop: 8 }} onPress={() => router.dismissTo('/account')} />
      </View>
      <View style={{ gap: 4 }}>
        <T v="heading">Bill</T>
        <BillView bill={bill} />
      </View>
    </Screen>
  );
}
