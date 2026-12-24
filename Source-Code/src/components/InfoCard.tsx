import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/theme';

interface InfoCardProps {
  title: string;
  description: string;
}

export function InfoCard({ title, description }: InfoCardProps) {
  return (
    <View style={styles.card} accessible accessibilityRole="summary">
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  title: {
    ...theme.typography.cardTitle,
    color: theme.colors.primary,
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
});
