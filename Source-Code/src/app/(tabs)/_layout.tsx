import { Redirect, Tabs, useRouter } from 'expo-router';

import { BottomNavigation, BottomNavItem, LoadingScreen } from '@/components';
import { MAIN_TABS } from '@/navigation/tabs';
import { useApp } from '@/store/AppContext';
import { MainTabKey } from '@/types';

const ROUTE_TO_TAB_KEY: Record<string, MainTabKey> = {
  index: 'home',
  services: 'services',
  assistant: 'assistant',
  report: 'report',
  activity: 'activity',
  profile: 'profile',
};

export default function TabsLayout() {
  const router = useRouter();
  const { hydrated, onboardingCompleted, t, issueDrafts } = useApp();

  if (!hydrated) {
    return <LoadingScreen message="Preparing Gramvia..." />;
  }

  if (!onboardingCompleted) {
    return <Redirect href="/onboarding" />;
  }

  const navItems: BottomNavItem[] = MAIN_TABS.map((tab) => ({
    key: tab.key,
    label: t.nav[tab.labelKey],
    accessibilityLabel: tab.accessibilityLabel,
    icon: tab.icon,
    activeIcon: tab.activeIcon,
    badgeCount: tab.key === 'activity' && issueDrafts.length > 0 ? issueDrafts.length : undefined,
  }));

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state }) => {
        const currentRoute = state.routes[state.index]?.name ?? 'index';
        const activeKey = ROUTE_TO_TAB_KEY[currentRoute] ?? 'home';

        return (
          <BottomNavigation
            items={navItems}
            activeKey={activeKey}
            onSelect={(key) => {
              const target = MAIN_TABS.find((tab) => tab.key === key);
              if (target) {
                router.navigate(target.href);
              }
            }}
          />
        );
      }}
    >
      <Tabs.Screen name="index" options={{ title: t.nav.home }} />
      <Tabs.Screen name="services" options={{ title: t.nav.services }} />
      <Tabs.Screen name="assistant" options={{ title: t.nav.assistant }} />
      <Tabs.Screen name="report" options={{ title: t.nav.report }} />
      <Tabs.Screen name="activity" options={{ title: t.nav.activity }} />
      <Tabs.Screen name="profile" options={{ title: t.nav.profile }} />
    </Tabs>
  );
}
