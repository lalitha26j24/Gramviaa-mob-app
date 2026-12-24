import { IconName } from '@/components';
import { TranslationBundle } from '@/i18n/translations';
import { MainTabKey } from '@/types';

export interface MainTabDefinition {
  key: MainTabKey;
  href: '/' | '/services' | '/assistant' | '/report' | '/activity' | '/profile';
  labelKey: keyof TranslationBundle['nav'];
  accessibilityLabel: string;
  icon: IconName;
  activeIcon: IconName;
}

export const MAIN_TABS: MainTabDefinition[] = [
  {
    key: 'home',
    href: '/',
    labelKey: 'home',
    accessibilityLabel: 'Home',
    icon: 'home-outline',
    activeIcon: 'home',
  },
  {
    key: 'services',
    href: '/services',
    labelKey: 'services',
    accessibilityLabel: 'Services',
    icon: 'documents-outline',
    activeIcon: 'documents',
  },
  {
    key: 'assistant',
    href: '/assistant',
    labelKey: 'assistant',
    accessibilityLabel: 'AI Assistant',
    icon: 'chatbubbles-outline',
    activeIcon: 'chatbubbles',
  },
  {
    key: 'report',
    href: '/report',
    labelKey: 'report',
    accessibilityLabel: 'Report Issues',
    icon: 'megaphone-outline',
    activeIcon: 'megaphone',
  },
  {
    key: 'activity',
    href: '/activity',
    labelKey: 'activity',
    accessibilityLabel: 'My Activity',
    icon: 'time-outline',
    activeIcon: 'time',
  },
  {
    key: 'profile',
    href: '/profile',
    labelKey: 'profile',
    accessibilityLabel: 'Profile',
    icon: 'person-circle-outline',
    activeIcon: 'person-circle',
  },
];
