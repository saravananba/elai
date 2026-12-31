import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LeafMeal } from '@/components/FoodArt';
import { Button, Icon, T } from '@/components/ui';
import { DELIVERY_MINUTES } from '@/lib/order';
import { useApp } from '@/state/app';
import { color, rupees } from '@/theme';

export default function Success() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { orders } = useApp();
  const inset = useSafeAreaInsets();
  const [width, setWidth] = useState(0);
  const order = orders.find((o) => o.id === id);
  if (!order) return <Redirect href="/" />;
  const cash = order.method === 'cash';
  return (
    <ScrollView
      style={{ backgroundColor: color.leafDeep }} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between', gap: 24, paddingTop: inset.top + 40, paddingBottom: inset.bottom + 24 }}>
      <StatusBar style="light" />
      <View style={{ paddingHorizontal: 24, gap: 8 }}>
        <Icon name="checkmark-circle" size={64} tint={color.turmeric} />
        <T v="title" tint={color.white} style={{ fontSize: 36, lineHeight: 43 }} accessibilityRole="header">Food ordered successfully</T>
        <T tint={color.white}>
          {cash ? `Pay ${rupees(order.bill.total)} in cash when your food arrives.` : `Payment of ${rupees(order.bill.total)} received.`}
          {` It should reach you in about ${DELIVERY_MINUTES} minutes.`}
        </T>
        <T v="small" tint="#CFE5C6">Order {order.id}{order.paymentRef ? `, payment ${order.paymentRef}` : ''}</T>
      </View>
      <View style={{ alignItems: 'center', overflow: 'hidden' }}>{width ? <LeafMeal width={width * 1.35} /> : null}</View>
      <View style={{ paddingHorizontal: 24, gap: 12 }}>
        <Button kind="accent" label="Track your order" onPress={() => router.replace(`/track/${order.id}`)} />
        <Button kind="quiet" label="Back to menu" onPress={() => router.dismissTo('/')} />
      </View>
    </ScrollView>
  );
}
