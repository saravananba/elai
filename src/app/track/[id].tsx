import { Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BillView } from '@/components/BillView';
import { RideScene } from '@/components/RideScene';
import { Button, Icon, Notice, Row, Screen, T } from '@/components/ui';
import { partnerById } from '@/data/partners';
import { DEMO_SPEED, progressOf, stageMessage, stages } from '@/lib/order';
import { useApp, useNow } from '@/state/app';
import { color, rupees } from '@/theme';

const paidBy = { upi: 'Paid by UPI', card: 'Paid by card', cash: 'Cash on delivery' };

export default function Track() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { orders } = useApp();
  const now = useNow(orders);
  const [width, setWidth] = useState(0);
  const [called, setCalled] = useState(false);
  const order = orders.find((o) => o.id === id);
  if (!order) return <Redirect href="/" />;
  const p = progressOf(order, now);
  const partner = partnerById(order.partnerId);

  return (
    <Screen>
      <View style={{ marginHorizontal: -20, marginTop: -20 }} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
        {width ? <RideScene width={width} ride={p.ride} showRider={p.hasPartner} /> : null}
      </View>

      <View>
        <T v="title">{p.done ? 'Delivered' : `Arriving in ${p.minutesLeft} min`}</T>
        <T tint={color.mute}>{stageMessage(p.stage.key, order)}</T>
      </View>

      <View style={s.partner}>
        <T v="heading" tint={color.white}>Your delivery partner</T>
        {p.hasPartner ? (
          <>
            <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
              <View style={s.avatar}><T v="heading" tint={color.leafDeep}>{partner.name.split(' ').map((w) => w[0]).join('')}</T></View>
              <View style={{ flex: 1 }}>
                <T v="strong" tint={color.white} style={{ fontSize: 18 }}>{partner.name}</T>
                <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
                  <Icon name="star" size={15} tint={color.turmeric} /><T v="small" tint={color.white}>{partner.rating} rating</T>
                </View>
              </View>
            </View>
            <View>
              <T tint={color.white}>{partner.vehicle}, {partner.plate}</T>
              <T tint={color.white}>{partner.phone}</T>
            </View>
            {p.done ? null : <Button kind="accent" icon="call" label={`Call ${partner.name.split(' ')[0]}`} onPress={() => setCalled(true)} />}
            {called ? <Notice text="This is a sample partner, so the number doesn’t connect. Real calls start once a delivery service is linked." /> : null}
          </>
        ) : <T tint={color.white}>We’re finding someone nearby. Their name, vehicle and number will show here.</T>}
      </View>

      <View>
        <T v="heading" style={{ marginBottom: 10 }}>Delivery updates</T>
        {stages.map((st, i) => {
          const done = i <= p.index;
          const last = i === stages.length - 1;
          return (
            <View key={st.key} style={{ flexDirection: 'row', gap: 14 }} accessibilityLabel={`${st.title}, ${done ? 'done' : 'not yet'}`}>
              <View style={{ alignItems: 'center', width: 24 }}>
                <Icon name={done ? 'checkmark-circle' : 'ellipse-outline'} size={24} tint={done ? color.leaf : '#9AA89D'} />
                {last ? null : <View style={{ flex: 1, width: 3, backgroundColor: i < p.index ? color.leaf : color.line }} />}
              </View>
              <View style={{ flex: 1, paddingBottom: last ? 0 : 16 }}>
                <T v={done ? 'strong' : 'body'} tint={done ? color.ink : color.mute}>{st.title}</T>
                {done ? <T v="small">{stageMessage(st.key, order)}</T> : null}
              </View>
            </View>
          );
        })}
      </View>

      <View style={{ gap: 4 }}>
        <T v="heading">Order {order.id}</T>
        {order.lines.map((l) => <Row key={l.id} left={`${l.qty} × ${l.name}`} right={rupees(l.price * l.qty)} />)}
        <View style={{ height: 1, backgroundColor: color.line, marginVertical: 8 }} />
        <BillView bill={order.bill} />
        <T v="small">{paidBy[order.method]}. Delivering to {order.address}</T>
      </View>
      <T v="small">Demo delivery: partners are samples and time runs {DEMO_SPEED} times faster. The picture is an illustration, not live GPS.</T>
    </Screen>
  );
}

const s = StyleSheet.create({
  partner: { backgroundColor: color.leafDeep, marginHorizontal: -20, padding: 20, gap: 14 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: color.turmeric, alignItems: 'center', justifyContent: 'center' },
});
