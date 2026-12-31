import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/ui';
import { color, font } from '@/theme';

const icon = (name: IconName) => function TabIcon({ color: tint }: { color: unknown }) {
  return <Icon name={name} size={24} tint={tint as string} />;
};

export default function TabLayout() {
  const inset = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false, tabBarActiveTintColor: color.leaf, tabBarInactiveTintColor: color.mute,
        tabBarLabelStyle: { fontFamily: font.medium, fontSize: 13, lineHeight: 18 },
        tabBarStyle: { borderColor: color.line, height: 62 + inset.bottom, paddingTop: 4 },
        sceneStyle: { backgroundColor: color.white },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Menu', tabBarIcon: icon('restaurant') }} />
      <Tabs.Screen name="orders" options={{ title: 'Orders', tabBarIcon: icon('receipt') }} />
      <Tabs.Screen name="account" options={{ title: 'Account', tabBarIcon: icon('person') }} />
    </Tabs>
  );
}
