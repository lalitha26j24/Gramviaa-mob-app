import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppInput,
  AppText,
  InfoCallout,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { checkBackendHealth, ServerHealthPayload } from '@/services/backendApiClient';
import {
  clearAllSecureSessions,
  getSecureItem,
  isSecureStorageAvailable,
} from '@/services/secureStorageService';
import { openExternalUrl } from '@/utils/links';

interface IntegrationCardSpec {
  id: 'ai' | 'maps' | 'digilocker' | 'bhashini';
  title: string;
  description: string;
  docsUrl: string;
  fallback: string;
}

const INTEGRATION_CARDS: IntegrationCardSpec[] = [
  {
    id: 'ai',
    title: 'AI Civic Assistant',
    description: 'Authorized HTTPS AI provider proxy for grounded Panchayat guidance.',
    docsUrl: 'https://ai.google.dev/',
    fallback: 'Offline grounded knowledge responder remains active.',
  },
  {
    id: 'maps',
    title: 'Maps & Directions',
    description: 'Optional server-side geocoding & office locator API.',
    docsUrl: 'https://developers.google.com/maps',
    fallback: 'Direct Google Maps HTTPS links work without a server key.',
  },
  {
    id: 'digilocker',
    title: 'DigiLocker (Authorized OAuth2)',
    description: 'Requires official API Setu partner approval and HTTPS redirect URI.',
    docsUrl: 'https://www.digilocker.gov.in/',
    fallback: 'Citizens are guided directly to the official DigiLocker app/portal.',
  },
  {
    id: 'bhashini',
    title: 'BHASHINI (EN / தமிழ் / हिन्दी)',
    description: 'Digital India voice & translation pipeline when partner keys are configured.',
    docsUrl: 'https://bhashini.gov.in/',
    fallback: 'On-device Expo Speech TTS and local EN/TA/HI dictionary stay active.',
  },
];

export function IntegrationsHubPanel() {
  const [apiBaseUrl, setApiBaseUrl] = useState(
    process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:5000/api/v1',
  );
  const [checking, setChecking] = useState(false);
  const [health, setHealth] = useState<ServerHealthPayload | null>(null);
  const [healthError, setHealthError] = useState('');
  const [secureAvailable, setSecureAvailable] = useState<boolean | null>(null);
  const [hasStoredToken, setHasStoredToken] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([isSecureStorageAvailable(), getSecureItem('gramvia_auth_token_v1')]).then(
      ([avail, token]) => {
        if (!active) return;
        setSecureAvailable(avail);
        setHasStoredToken(Boolean(token));
      },
    );
    return () => {
      active = false;
    };
  }, []);

  const handleCheckHealth = async () => {
    setChecking(true);
    setHealthError('');
    setStatusNote('');
    const result = await checkBackendHealth(apiBaseUrl);
    setChecking(false);
    if (!result.ok || !result.data) {
      setHealth(null);
      setHealthError(result.error || 'Unable to verify backend health.');
      return;
    }
    setHealth(result.data);
    setStatusNote('Live backend health verified.');
  };

  const handleClearSecureTokens = async () => {
    await clearAllSecureSessions();
    setHasStoredToken(false);
    setStatusNote('All secure auth tokens cleared from this device.');
  };

  return (
    <View style={styles.container}>
      <InfoCallout
        variant="official"
        icon="server-outline"
        title="Backend & Authorized Integrations"
        message="Gramvia connects to a Node.js + Express + MongoDB backend (server/) with JWT RBAC and Expo SecureStore. External integrations only activate when authorized keys are configured on the server."
      />

      {statusNote ? (
        <AppText variant="caption" color="brand" accessibilityLiveRegion="polite">
          {statusNote}
        </AppText>
      ) : null}

      <SectionHeader
        title="1. Node.js / Express / MongoDB Health"
        subtitle="Check connectivity to your configured Gramvia API server"
      />
      <AppCard variant="elevated">
        <AppInput
          label="API Base URL"
          value={apiBaseUrl}
          onChangeText={setApiBaseUrl}
          autoCapitalize="none"
          placeholder="https://api.example.org/api/v1"
        />
        <AppButton
          label={checking ? 'Checking Health...' : 'Check Server Health'}
          variant="primary"
          leftIcon="pulse-outline"
          disabled={checking}
          onPress={() => void handleCheckHealth()}
        />

        {health ? (
          <View style={styles.wrapRow}>
            <StatusBadge label="API Online" variant="success" />
            <StatusBadge
              label={health.databaseConnected ? 'MongoDB Connected' : 'MongoDB Offline'}
              variant={health.databaseConnected ? 'success' : 'warning'}
            />
          </View>
        ) : null}

        {healthError ? (
          <InfoCallout
            variant="warning"
            icon="cloud-offline-outline"
            title="Offline / Unreachable"
            message={healthError}
          />
        ) : null}
      </AppCard>

      <SectionHeader
        title="2. Secure Storage (Expo SecureStore)"
        subtitle="Stores session tokens only — never Aadhaar, OTP, or banking details"
      />
      <AppCard variant="elevated">
        <View style={styles.wrapRow}>
          <StatusBadge
            label={
              secureAvailable === null
                ? 'Checking...'
                : secureAvailable
                  ? 'SecureStore Ready'
                  : 'Unavailable on Platform'
            }
            variant={secureAvailable ? 'success' : 'warning'}
          />
          <StatusBadge
            label={hasStoredToken ? 'Auth Token Present' : 'No Active Token'}
            variant={hasStoredToken ? 'info' : 'neutral'}
          />
        </View>
        <AppButton
          label="Clear Stored Auth Tokens"
          size="sm"
          variant="outline"
          leftIcon="trash-outline"
          onPress={() => void handleClearSecureTokens()}
        />
      </AppCard>

      <SectionHeader
        title="3. Authorized External Integrations"
        subtitle="Honest availability flags reported by server configuration"
      />
      {INTEGRATION_CARDS.map((card) => {
        const isLive = health?.integrations[card.id] ?? false;
        return (
          <AppCard key={card.id} variant="outlined">
            <View style={styles.wrapRow}>
              <StatusBadge
                label={isLive ? 'Configured on Server' : 'Requires Authorization'}
                variant={isLive ? 'success' : 'guidance'}
              />
            </View>
            <AppText variant="bodyStrong">{card.title}</AppText>
            <AppText variant="body" color="secondary">
              {card.description}
            </AppText>
            <AppText variant="caption" color="muted">
              Fallback: {card.fallback}
            </AppText>
            <AppButton
              label="Open Official Portal"
              size="sm"
              variant="outline"
              leftIcon="open-outline"
              onPress={() => void openExternalUrl(card.docsUrl)}
            />
          </AppCard>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
