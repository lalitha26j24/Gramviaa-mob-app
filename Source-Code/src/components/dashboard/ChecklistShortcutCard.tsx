import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, StatusBadge } from '@/components';
import { useApp } from '@/store/AppContext';
import { TOUCH_TARGET_MIN, useTheme } from '@/theme';

export interface ChecklistShortcutCardProps {
  onOpenServices: () => void;
}

export function ChecklistShortcutCard({ onOpenServices }: ChecklistShortcutCardProps) {
  const { theme } = useTheme();
  const { checklistItems, toggleChecklistItem, resetChecklist } = useApp();

  const completedCount = checklistItems.filter((item) => item.checked).length;
  const totalCount = checklistItems.length;
  const allReady = completedCount === totalCount && totalCount > 0;

  return (
    <AppCard variant="elevated">
      <View style={styles.headerRow}>
        <StatusBadge
          label={`${completedCount} / ${totalCount} Ready`}
          variant={allReady ? 'success' : 'info'}
          icon={allReady ? 'checkmark-circle' : 'clipboard-outline'}
        />
        <AppButton label="Reset" variant="ghost" size="sm" onPress={resetChecklist} />
      </View>

      <AppText variant="body" color="secondary">
        Keep basic proofs ready before visiting your Village Panchayat or e-Sevai centre. Never
        store Aadhaar numbers, OTPs, or bank credentials here.
      </AppText>

      <View style={styles.list}>
        {checklistItems.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => toggleChecklistItem(item.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: item.checked }}
            accessibilityLabel={item.label}
            style={[
              styles.checkRow,
              {
                borderColor: item.checked ? theme.colors.success : theme.colors.border,
                backgroundColor: item.checked ? theme.colors.successSoft : theme.colors.surface,
                borderRadius: theme.radii.md,
                borderWidth: theme.borderWidth,
              },
            ]}
          >
            <Ionicons
              name={item.checked ? 'checkbox' : 'square-outline'}
              size={22}
              color={item.checked ? theme.colors.success : theme.colors.textSecondary}
            />
            <View style={styles.checkText}>
              <AppText
                variant="bodyStrong"
                color={item.checked ? 'success' : 'primary'}
                style={item.checked ? styles.checkedText : undefined}
              >
                {item.label}
              </AppText>
              <AppText variant="caption" color="secondary">
                {item.note}
              </AppText>
            </View>
          </Pressable>
        ))}
      </View>

      <AppButton
        label="Check Document Lists in Guides"
        variant="outline"
        size="sm"
        leftIcon="document-text-outline"
        onPress={onOpenServices}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  list: {
    gap: 8,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 12,
    minHeight: TOUCH_TARGET_MIN,
  },
  checkText: {
    flex: 1,
    gap: 2,
  },
  checkedText: {
    textDecorationLine: 'line-through',
  },
});
