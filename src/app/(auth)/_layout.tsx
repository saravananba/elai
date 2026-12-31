import { Stack } from 'expo-router';

import { color, font } from '@/theme';

// Start signed-out visitors here rather than on the first route by name.
export const unstable_settings = { anchor: 'welcome' };

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: color.leaf, headerShadowVisible: false, headerBackButtonDisplayMode: 'minimal',
        headerTitleStyle: { fontFamily: font.display, fontSize: 20 }, contentStyle: { backgroundColor: color.white },
      }}>
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="signup" options={{ title: 'Create account' }} />
      <Stack.Screen name="login" options={{ title: 'Log in' }} />
    </Stack>
  );
}
