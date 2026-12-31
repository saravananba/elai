import { Pressable, StyleSheet, View } from 'react-native';

import { useApp } from '@/state/app';
import { color } from '@/theme';
import { Icon, T } from './ui';

export function QtyButton({ id, name }: { id: string; name: string }) {
  const { cart, changeQty } = useApp();
  const qty = cart[id] ?? 0;
  if (!qty) {
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={`Add ${name}`} onPress={() => changeQty(id, 1)}
        style={({ pressed }) => [s.box, s.add, pressed && { opacity: 0.8 }]}>
        <T v="strong" tint={color.leaf}>Add</T>
      </Pressable>
    );
  }
  return (
    <View style={[s.box, { backgroundColor: color.leaf }]}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Remove one ${name}`} onPress={() => changeQty(id, -1)} style={s.step}>
        <Icon name="remove" size={18} tint={color.white} />
      </Pressable>
      <T v="strong" tint={color.white} accessibilityLabel={`${qty} ${name} in cart`}>{qty}</T>
      <Pressable accessibilityRole="button" accessibilityLabel={`Add one ${name}`} onPress={() => changeQty(id, 1)} style={s.step}>
        <Icon name="add" size={18} tint={color.white} />
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  box: { width: 108, height: 44, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  add: { backgroundColor: color.white, borderWidth: 1.5, borderColor: color.leaf, justifyContent: 'center' },
  step: { width: 38, height: 44, alignItems: 'center', justifyContent: 'center' },
});
