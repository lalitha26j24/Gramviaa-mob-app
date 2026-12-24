import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { TOUCH_TARGET_MIN, useTheme } from '@/theme';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function SectionHeader({ title, subtitle, actionLabel, onActionPress }: SectionHeaderProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.textBlock}>
        <AppText variant="h2" color="primary" accessibilityRole="header">
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color="secondary">
            {subtitle}
          </AppText>
        ) : null}
      </View>

      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={[
            styles.actionButton,
            {
              borderRadius: theme.radii.sm,
              paddingHorizontal: theme.spacing.sm,
            },
          ]}
          hitSlop={8}
        >
          <AppText variant="label" color="brandSecondary">
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
  actionButton: {
    minHeight: TOUCH_TARGET_MIN - 8,
    justifyContent: 'center',
  },
});
