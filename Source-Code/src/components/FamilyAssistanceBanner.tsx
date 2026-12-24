import { AppText, InfoCallout } from '@/components';
import { useApp } from '@/store/AppContext';

export function FamilyAssistanceBanner() {
  const { familyAssistance, t } = useApp();

  if (!familyAssistance.enabled) {
    return null;
  }

  const label = familyAssistance.assistingLabel.trim();
  const title = label ? `${t.common.familyBannerPrefix}: ${label}` : t.common.familyBannerPrefix;

  return (
    <InfoCallout
      variant="official"
      icon="people"
      title={title}
      message="Simplified larger text is recommended while helping another citizen navigate Gramvia."
    />
  );
}

export function GuestAccessBadge() {
  const { accountMode, profile, t } = useApp();
  return (
    <AppText variant="caption" color="secondary">
      {accountMode === 'registered' && profile ? profile.fullName : t.common.guestMode}
    </AppText>
  );
}
