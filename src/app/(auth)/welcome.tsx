import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LeafMeal } from '@/components/FoodArt';
import { Button, T } from '@/components/ui';
import { color } from '@/theme';

export default function Welcome() {
  const inset = useSafeAreaInsets();
  const [width, setWidth] = useState(0);
  return (
    <ScrollView
      style={{ backgroundColor: color.leafDeep }} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between', gap: 28, paddingTop: inset.top + 32, paddingBottom: inset.bottom + 24 }}>
      <StatusBar style="light" />
      <View style={{ paddingHorizontal: 24 }}>
        <T v="title" tint={color.turmeric} style={{ fontSize: 52, lineHeight: 64 }}>இலை Elai</T>
        <T tint={color.white} style={{ fontSize: 18, lineHeight: 27 }}>
          Idly, dosa, pongal and temple-style rice, brought hot to your door.
        </T>
      </View>
      <View style={{ alignItems: 'center', overflow: 'hidden' }}>
        {width ? <LeafMeal width={width * 1.35} /> : null}
      </View>
      <View style={{ paddingHorizontal: 24, gap: 12 }}>
        <Button kind="accent" label="Create account" onPress={() => router.push('/signup')} />
        <Button kind="quiet" label="Log in" onPress={() => router.push('/login')} />
      </View>
    </ScrollView>
  );
}
