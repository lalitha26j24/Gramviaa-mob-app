import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { INDIA_STATES } from '@/data/locations';
import { GOVERNMENT_OFFICES_DIRECTORY } from '@/data/offices';
import { useApp } from '@/store/AppContext';
import { IssueCoordinates } from '@/types';
import { OfficeCategory } from '@/types/offices';
import { captureCurrentGpsLocation, formatCoordinates } from '@/utils/issueReporting';
import { openExternalUrl } from '@/utils/links';
import {
  ALL_OFFICE_CATEGORIES,
  buildMapsDirectionsUrl,
  buildMapsSearchUrl,
  filterOffices,
  OFFICE_CATEGORY_LABELS,
  openPhoneDialer,
  validateOfficeDirectory,
} from '@/utils/offices';

const CATEGORY_FILTERS: (OfficeCategory | 'all')[] = ['all', ...ALL_OFFICE_CATEGORIES];

export function OfficeFinderTool() {
  const { location } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<OfficeCategory | 'all'>('all');
  const [districtId, setDistrictId] = useState<string | 'all'>(location.districtId);
  const [userCoords, setUserCoords] = useState<IssueCoordinates | undefined>(undefined);
  const [gpsNotice, setGpsNotice] = useState('');

  const tnDistricts = useMemo(() => INDIA_STATES.find((s) => s.id === 'tn')?.districts ?? [], []);

  const validation = useMemo(() => validateOfficeDirectory(GOVERNMENT_OFFICES_DIRECTORY), []);

  const filtered = useMemo(
    () => filterOffices(GOVERNMENT_OFFICES_DIRECTORY, query, category, districtId),
    [query, category, districtId],
  );

  const handleLocateMe = async () => {
    setGpsNotice('Requesting foreground location for directions...');
    const res = await captureCurrentGpsLocation();
    setGpsNotice(res.message);
    if (res.ok && res.coordinates) {
      setUserCoords(res.coordinates);
    }
  };

  return (
    <View style={styles.container}>
      <InfoCallout
        variant={validation.valid ? 'official' : 'warning'}
        icon="business-outline"
        title="Tamil Nadu Government Office Directory"
        message={`Browse ${validation.totalCount} verified portal references covering Panchayat, BDO, District Collectorate, and e-Sevai centres. Street addresses marked "Confirm Locally" should be checked on the linked official portal before visiting.`}
      />

      {/* GPS Origin for Directions */}
      <AppCard variant="filled">
        <View style={styles.chipRow}>
          <AppButton
            label={userCoords ? 'Update My GPS Location' : 'Use My Location for Directions'}
            size="sm"
            variant="secondary"
            leftIcon="navigate-outline"
            onPress={() => {
              void handleLocateMe();
            }}
          />
          {userCoords ? (
            <AppButton
              label="Clear GPS"
              size="sm"
              variant="ghost"
              onPress={() => {
                setUserCoords(undefined);
                setGpsNotice('');
              }}
            />
          ) : null}
        </View>
        {userCoords ? (
          <StatusBadge
            label={`Origin: ${formatCoordinates(userCoords)}`}
            variant="success"
            icon="location"
          />
        ) : null}
        {gpsNotice ? (
          <AppText variant="caption" color="secondary">
            {gpsNotice}
          </AppText>
        ) : null}
      </AppCard>

      {/* Search & Filters */}
      <AppInput
        label="Search Offices"
        placeholder="e.g., Collectorate, BDO, Melur, e-Sevai..."
        value={query}
        onChangeText={setQuery}
        leftIcon="search-outline"
        rightIcon={query ? 'close-circle' : undefined}
        rightIconAccessibilityLabel="Clear office search"
        onRightIconPress={() => setQuery('')}
      />

      <SectionHeader title="Office Type" />
      <View style={styles.chipRow}>
        {CATEGORY_FILTERS.map((cat) => (
          <AppButton
            key={cat}
            label={OFFICE_CATEGORY_LABELS[cat]}
            size="sm"
            variant={category === cat ? 'primary' : 'outline'}
            onPress={() => setCategory(cat)}
          />
        ))}
      </View>

      <SectionHeader title="District" subtitle="Defaults to your selected district" />
      <View style={styles.chipRow}>
        <AppButton
          label="All Districts"
          size="sm"
          variant={districtId === 'all' ? 'secondary' : 'outline'}
          onPress={() => setDistrictId('all')}
        />
        {tnDistricts.map((dist) => (
          <AppButton
            key={dist.id}
            label={dist.name}
            size="sm"
            variant={districtId === dist.id ? 'secondary' : 'outline'}
            onPress={() => setDistrictId(dist.id)}
          />
        ))}
      </View>

      <SectionHeader
        title={`Offices Found (${filtered.length})`}
        subtitle="Open Google Maps, Directions, Official Portal, or Verified Helpline"
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching offices in this filter"
          description="Try switching District to All Districts or Office Type to All Offices."
          actionLabel="Show All Offices"
          onActionPress={() => {
            setQuery('');
            setCategory('all');
            setDistrictId('all');
          }}
        />
      ) : (
        <View style={styles.list}>
          {filtered.map((office) => (
            <AppCard key={office.id} variant="elevated">
              <View style={styles.chipRow}>
                <StatusBadge label={OFFICE_CATEGORY_LABELS[office.category]} variant="info" />
                <StatusBadge
                  label={office.addressVerified ? 'Portal Verified' : 'Confirm Locally'}
                  variant={office.addressVerified ? 'success' : 'warning'}
                />
              </View>

              <AppText variant="h3" color="brand" accessibilityRole="header">
                {office.name}
              </AppText>
              <AppText variant="caption" color="muted">
                {office.districtName} • Source: {office.sourceLabel} • Verified:{' '}
                {office.lastVerifiedDate}
              </AppText>

              <View style={styles.block}>
                <AppText variant="label" color="primary">
                  Address:
                </AppText>
                <AppText variant="body" color="secondary">
                  {office.address}
                </AppText>
              </View>

              <View style={styles.block}>
                <AppText variant="label" color="primary">
                  Contact & Timings:
                </AppText>
                <AppText variant="caption" color="secondary">
                  {office.contactNote}
                </AppText>
                <AppText variant="caption" color="muted">
                  {office.timingsNote}
                </AppText>
              </View>

              <View style={styles.block}>
                <AppText variant="label" color="primary">
                  Services Handled:
                </AppText>
                {office.servicesHandled.map((srv) => (
                  <AppText key={srv} variant="caption" color="secondary">
                    • {srv}
                  </AppText>
                ))}
              </View>

              <View style={styles.chipRow}>
                <AppButton
                  label="View on Map"
                  size="sm"
                  variant="outline"
                  leftIcon="map-outline"
                  onPress={() => openExternalUrl(buildMapsSearchUrl(office.mapsQuery))}
                />
                <AppButton
                  label="Directions"
                  size="sm"
                  variant="primary"
                  leftIcon="navigate-outline"
                  onPress={() =>
                    openExternalUrl(buildMapsDirectionsUrl(office.mapsQuery, userCoords))
                  }
                />
                {office.phoneNumber ? (
                  <AppButton
                    label={`Call ${office.phoneNumber}`}
                    size="sm"
                    variant="secondary"
                    leftIcon="call-outline"
                    onPress={() => openPhoneDialer(office.phoneNumber!)}
                  />
                ) : null}
                <AppButton
                  label={office.officialPortalLabel}
                  size="sm"
                  variant="ghost"
                  leftIcon="open-outline"
                  onPress={() => openExternalUrl(office.officialPortalUrl)}
                />
              </View>
            </AppCard>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  list: {
    gap: 12,
  },
  block: {
    gap: 2,
  },
});
