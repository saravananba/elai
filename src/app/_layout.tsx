import { BalooThambi2_700Bold } from '@expo-google-fonts/baloo-thambi-2/700Bold';
import { HindMadurai_400Regular } from '@expo-google-fonts/hind-madurai/400Regular';
import { HindMadurai_500Medium } from '@expo-google-fonts/hind-madurai/500Medium';
import { HindMadurai_700Bold } from '@expo-google-fonts/hind-madurai/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';

import { UpdateBanner } from '@/components/UpdateBanner';
import { AppProvider, useApp } from '@/state/app';
import { color, font } from '@/theme';

void SplashScreen.preventAutoHideAsync();

function Navigator() {
  const { ready, user } = useApp();
  const [loaded, failed] = useFonts({
    [font.display]: BalooThambi2_700Bold,
    [font.body]: HindMadurai_400Regular,
    [font.medium]: HindMadurai_500Medium,
    [font.bold]: HindMadurai_700Bold,
  });
  const show = ready && (loaded || !!failed);
  useEffect(() => { if (show) void SplashScreen.hideAsync(); }, [show]);
  if (!show) return null;

  return (
    // The width limit keeps the phone layout when the app runs in a wide browser.
    <View style={{ flex: 1, backgroundColor: color.leafDeep }}>
      <View style={{ flex: 1, width: '100%', maxWidth: 520, alignSelf: 'center' }}>
        <StatusBar style="auto" />
        <Stack
          screenOptions={{
            headerTintColor: color.leaf,
            headerTitleStyle: { fontFamily: font.display, fontSize: 20 },
            headerShadowVisible: false,
            headerBackButtonDisplayMode: 'minimal',
            contentStyle: { backgroundColor: color.white },
          }}>
          <Stack.Protected guard={!user}>
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          </Stack.Protected>
          <Stack.Protected guard={!!user}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="cart" options={{ title: 'Your cart' }} />
            <Stack.Screen name="payment" options={{ title: 'Payment' }} />
            <Stack.Screen name="success/[id]" options={{ headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="track/[id]" options={{ title: 'Track order' }} />
          </Stack.Protected>
        </Stack>
        <UpdateBanner />
      </View>
    </View>
  );
}

export default function RootLayout() {
  return <AppProvider><Navigator /></AppProvider>;
}
