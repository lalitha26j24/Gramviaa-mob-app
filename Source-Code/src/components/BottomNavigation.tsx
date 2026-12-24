import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { IconName } from '@/components/AppButton';
import { AppText } from '@/components/AppText';
import { TOUCH_TARGET_MIN, useTheme } from '@/theme';

export interface BottomNavItem {
  key: string;
  label: string;
  icon: IconName;
  activeIcon?: IconName;
  badgeCount?: number;
}

export interface BottomNavigationProps {
  items: BottomNavItem[];
  activeKey: string;
  onSelect: (key: string) => void;
}

export function BottomNavigation({ items, activeKey, onSelect }: BottomNavigationProps) {
  const { theme } = useTheme();

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surfaceElevated,
          borderTopColor: theme.colors.border,
          borderTopWidth: theme.borderWidth,
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.sm,
        },
        theme.shadows.md,
      ]}
    >
      {items.map((item) => {
        const isActive = item.key === activeKey;
        const iconName = isActive && item.activeIcon ? item.activeIcon : item.icon;
        const color = isActive ? theme.colors.primary : theme.colors.textMuted;

        return (
          <Pressable
            key={item.key}
            onPress={() => onSelect(item.key)}
            accessibilityRole="tab"
            accessibilityLabel={item.label}
            accessibilityState={{ selected: isActive }}
            style={styles.tab}
          >
            <View
              style={[
                styles.iconPill,
                {
                  backgroundColor: isActive ? theme.colors.primarySoft : 'transparent',
                  borderRadius: theme.radii.pill,
                  borderColor:
                    isActive && theme.isHighContrast ? theme.colors.primary : 'transparent',
                  borderWidth: isActive && theme.isHighContrast ? 2 : 0,
                },
              ]}
            >
              <Ionicons name={iconName} size={22} color={color} />
              {item.badgeCount && item.badgeCount > 0 ? (
                <View style={[styles.badge, { backgroundColor: theme.colors.error }]}>
                  <AppText variant="overline" color="inverse">
                    {item.badgeCount > 9 ? '9+' : String(item.badgeCount)}
                  </AppText>
                </View>
              ) : null}
            </View>
            <AppText
              variant="caption"
              style={{
                color,
                fontWeight: isActive ? '700' : '500',
              }}
              numberOfLines={1}
            >
              {item.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    minHeight: TOUCH_TARGET_MIN + 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  iconPill: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
});
