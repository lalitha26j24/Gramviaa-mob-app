import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { IconName } from '@/components/AppButton';
import { AppCard } from '@/components/AppCard';
import { AppText } from '@/components/AppText';
import { useTheme } from '@/theme';

interface InfoCardProps {
  title: string;
  description: string;
  icon?: IconName;
  onPress?: () => void;
}

export function InfoCard({ title, description, icon, onPress }: InfoCardProps) {
  const { theme } = useTheme();

  return (
    <AppCard variant="elevated" onPress={onPress} accessibilityLabel={title}>
      <View style={styles.row}>
        {icon ? (
          <View
            style={[
              styles.iconBox,
              {
                backgroundColor: theme.colors.primarySoft,
                borderRadius: theme.radii.md,
                borderColor: theme.colors.primary,
                borderWidth: theme.isHighContrast ? 2 : 0,
              },
            ]}
          >
            <Ionicons name={icon} size={22} color={theme.colors.primary} />
          </View>
        ) : null}
        <View style={styles.textBlock}>
          <AppText variant="h3" color="brand">
            {title}
          </AppText>
          <AppText variant="body" color="secondary">
            {description}
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    flex: 1,
    gap: 4,
  },
});
