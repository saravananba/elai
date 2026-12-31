import { router, useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, SectionList, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FoodArt, LeafMeal } from '@/components/FoodArt';
import { QtyButton } from '@/components/QtyButton';
import { Button, Empty, Icon, T } from '@/components/ui';
import { categories, menu, type Category, type MenuItem } from '@/data/menu';
import { progressOf } from '@/lib/order';
import { useApp, useNow } from '@/state/app';
import { color, font, rupees } from '@/theme';

const filters = ['All', ...categories] as const;

function Dish({ item }: { item: MenuItem }) {
  return (
    <View style={s.dish}>
      <View style={{ flex: 1, gap: 2 }}>
        <T v="heading">{item.name}</T>
        <T v="small" tint={color.leaf}>{item.tamil}</T>
        <T v="small">{item.about}</T>
        <T v="strong" style={{ marginTop: 4 }}>{rupees(item.price)}</T>
      </View>
      <View style={{ alignItems: 'center' }}>
        <FoodArt kind={item.id} width={128} />
        <View style={{ marginTop: -4 }}><QtyButton id={item.id} name={item.name} /></View>
      </View>
    </View>
  );
}

export default function Menu() {
  const { user, count, bill, orders } = useApp();
  const now = useNow(orders);
  const inset = useSafeAreaInsets();
  const focused = useIsFocused();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'All' | Category>('All');

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = menu.filter((m) => {
    const text = `${m.name} ${m.tamil} ${m.also ?? ''} ${m.about}`.toLowerCase();
    return (filter === 'All' || m.category === filter) && words.every((w) => text.includes(w));
  });
  const sections = categories
    .map((title) => ({ title, data: matches.filter((m) => m.category === title) }))
    .filter((x) => x.data.length);
  const active = orders.find((o) => !progressOf(o, now).done);
  const live = active && progressOf(active, now);

  return (
    <View style={{ flex: 1 }}>
      {focused ? <StatusBar style="light" /> : null}
      <SectionList
        sections={sections} keyExtractor={(m) => m.id} renderItem={({ item }) => <Dish item={item} />}
        stickySectionHeadersEnabled={false} keyboardShouldPersistTaps="handled" initialNumToRender={6}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderSectionHeader={({ section }) => <T v="title" style={s.section}>{section.title}</T>}
        ListHeaderComponent={
          <View>
            <View style={[s.hero, { paddingTop: inset.top + 16 }]}>
              <View style={s.art}><LeafMeal width={330} /></View>
              <T v="small" tint="#CFE5C6">Deliver to</T>
              <Pressable accessibilityRole="button" accessibilityLabel="Change delivery address" onPress={() => router.navigate('/account')} style={s.address}>
                <Icon name="location" size={18} tint={color.turmeric} />
                <T v="strong" tint={color.white} numberOfLines={1} style={{ flexShrink: 1 }}>{user?.address}</T>
                <Icon name="chevron-down" size={16} tint={color.white} />
              </Pressable>
              <T v="title" tint={color.white} style={{ marginTop: 12, width: 210 }}>
                Vanakkam {user?.name.split(' ')[0]}, hungry?
              </T>
              <View style={s.search}>
                <Icon name="search" size={20} tint={color.mute} />
                <TextInput
                  accessibilityLabel="Search dishes" placeholder="Search idly, dosa, sadham" placeholderTextColor={color.mute}
                  value={query} onChangeText={setQuery} style={s.searchInput} returnKeyType="search"
                />
                {query ? (
                  <Pressable accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={12} onPress={() => setQuery('')}>
                    <Icon name="close-circle" size={20} tint={color.mute} />
                  </Pressable>
                ) : null}
              </View>
            </View>
            {active && live ? (
              <Pressable accessibilityRole="button" style={s.live} onPress={() => router.push(`/track/${active.id}`)}>
                <Icon name="bicycle" size={24} tint={color.leafDeep} />
                <T v="strong" tint={color.leafDeep} style={{ flex: 1 }}>{live.stage.title}</T>
                <T v="strong" tint={color.leafDeep}>{live.minutesLeft} min</T>
                <Icon name="chevron-forward" size={18} tint={color.leafDeep} />
              </Pressable>
            ) : null}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
              {filters.map((f) => (
                <Pressable key={f} accessibilityRole="button" accessibilityState={{ selected: f === filter }} onPress={() => setFilter(f)}
                  style={[s.chip, f === filter && { backgroundColor: color.leaf, borderColor: color.leaf }]}>
                  <T style={{ fontFamily: font.medium }} tint={f === filter ? color.white : color.ink}>{f}</T>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={
          <Empty title="No dishes found" text="Try another name, or look at the full menu."
            action={<Button kind="quiet" label="Show full menu" onPress={() => { setQuery(''); setFilter('All'); }} />} />
        }
      />
      {count ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`View cart, ${count} items`} onPress={() => router.push('/cart')}
          style={({ pressed }) => [s.cart, pressed && { opacity: 0.9 }]}>
          <T v="strong" tint={color.leafDeep} style={{ flex: 1 }}>{count} {count === 1 ? 'item' : 'items'}, {rupees(bill.items)}</T>
          <T v="strong" tint={color.leafDeep}>View cart</T>
          <Icon name="arrow-forward" size={20} tint={color.leafDeep} />
        </Pressable>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  hero: { backgroundColor: color.leafDeep, paddingHorizontal: 20, paddingBottom: 20, overflow: 'hidden' },
  art: { position: 'absolute', right: -150, bottom: 56 },
  address: { flexDirection: 'row', gap: 6, alignItems: 'center', minHeight: 32, maxWidth: '72%' },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: color.white, borderRadius: 14, paddingHorizontal: 14, height: 52, marginTop: 24 },
  searchInput: { flex: 1, minWidth: 0, height: 52, fontFamily: font.body, fontSize: 16, color: color.ink },
  live: { flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: color.turmeric, paddingHorizontal: 20, minHeight: 56 },
  chips: { gap: 8, paddingHorizontal: 20, paddingTop: 16 },
  chip: { height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1.5, borderColor: color.line, justifyContent: 'center' },
  section: { paddingHorizontal: 20, paddingTop: 24 },
  dish: { flexDirection: 'row', gap: 14, paddingHorizontal: 20, paddingVertical: 18, borderBottomWidth: 1, borderColor: color.line },
  cart: { flexDirection: 'row', gap: 8, alignItems: 'center', backgroundColor: color.turmeric, paddingHorizontal: 20, height: 60 },
});
