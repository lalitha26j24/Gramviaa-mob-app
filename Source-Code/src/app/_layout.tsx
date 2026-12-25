import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppProvider } from '@/store/AppContext';
import { ThemeProvider, useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore when splash screen is unavailable (e.g., web or test environments).
});

function ThemedRoot() {
  const { theme } = useTheme();

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {
      // Ignore hide errors in non-native environments.
    });
  }, []);

  return (
    <>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="guides/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="readiness" options={{ headerShown: false }} />
        <Stack.Screen name="prepare" options={{ headerShown: false }} />
        <Stack.Screen name="schemes" options={{ headerShown: false }} />
        <Stack.Screen name="voice-assist" options={{ headerShown: false }} />
        <Stack.Screen name="scanner" options={{ headerShown: false }} />
        <Stack.Screen name="offices" options={{ headerShown: false }} />
        <Stack.Screen name="development" options={{ headerShown: false }} />
        <Stack.Screen name="academy" options={{ headerShown: false }} />
        <Stack.Screen name="offline-family" options={{ headerShown: false }} />
        <Stack.Screen name="accessibility" options={{ headerShown: false }} />
        <Stack.Screen name="admin" options={{ headerShown: false }} />
        <Stack.Screen name="integrations" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppProvider>
          <ThemedRoot />
        </AppProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
