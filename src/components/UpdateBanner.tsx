import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { progressOf, stageMessage, stages } from '@/lib/order';
import { useApp, useNow } from '@/state/app';
import { color } from '@/theme';
import { Icon, T } from './ui';

/** Drops in from the top, on any screen, whenever an order moves to a new stage. */
export function UpdateBanner() {
  const { orders } = useApp();
  const now = useNow(orders);
  const inset = useSafeAreaInsets();
  const seen = useRef<Record<string, number>>({});
  const [shown, setShown] = useState<{ orderId: string; title: string; text: string } | null>(null);

  useEffect(() => {
    for (const o of orders) {
      const { index } = progressOf(o, now);
      const before = seen.current[o.id];
      seen.current[o.id] = index;
      if (before !== undefined && index > before) {
        setShown({ orderId: o.id, title: stages[index].title, text: stageMessage(stages[index].key, o) });
      }
    }
  }, [now, orders]);

  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setShown(null), 6000);
    return () => clearTimeout(t);
  }, [shown]);

  if (!shown || !orders.some((o) => o.id === shown.orderId)) return null;
  return (
    <View style={[s.wrap, { top: inset.top + 8 }]} accessibilityLiveRegion="polite">
      <Pressable accessibilityRole="button" style={s.card}
        onPress={() => { setShown(null); router.navigate(`/track/${shown.orderId}`); }}>
        <Icon name="bicycle" size={26} tint={color.leafDeep} />
        <View style={{ flex: 1 }}>
          <T v="strong" tint={color.leafDeep}>{shown.title}</T>
          <T v="small" tint={color.leafDeep}>{shown.text}</T>
        </View>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { position: 'absolute', left: 12, right: 12 },
  card: {
    flexDirection: 'row', gap: 12, alignItems: 'center', padding: 14, borderRadius: 16,
    backgroundColor: color.turmeric, boxShadow: '0 6px 20px rgba(14,63,39,0.28)',
  },
});
