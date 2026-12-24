import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, InfoCallout, SectionHeader, StatusBadge } from '@/components';
import { INDIA_STATES } from '@/data/locations';
import { SelectedLocation } from '@/types';

export interface LocationSelectorProps {
  value: SelectedLocation;
  onChange: (location: SelectedLocation) => void;
}

export function LocationSelector({ value, onChange }: LocationSelectorProps) {
  const [selectedStateId, setSelectedStateId] = useState(value.stateId);
  const [selectedDistrictId, setSelectedDistrictId] = useState(value.districtId);

  const selectedState = useMemo(
    () => INDIA_STATES.find((s) => s.id === selectedStateId) ?? INDIA_STATES[0],
    [selectedStateId],
  );

  const selectedDistrict = useMemo(
    () =>
      selectedState.districts.find((d) => d.id === selectedDistrictId) ??
      selectedState.districts[0],
    [selectedState, selectedDistrictId],
  );

  return (
    <View style={styles.container}>
      <SectionHeader title="State" subtitle="Initial launch focuses on Tamil Nadu, India" />
      <View style={styles.chipRow}>
        {INDIA_STATES.map((stateItem) => {
          const isSelected = stateItem.id === selectedStateId;
          return (
            <AppButton
              key={stateItem.id}
              label={stateItem.supported ? stateItem.name : `${stateItem.name} (Soon)`}
              size="sm"
              variant={isSelected ? 'primary' : 'outline'}
              disabled={!stateItem.supported}
              onPress={() => {
                setSelectedStateId(stateItem.id);
                const firstDistrict = stateItem.districts[0];
                const firstBody = firstDistrict?.localBodies[0];
                if (firstDistrict && firstBody) {
                  setSelectedDistrictId(firstDistrict.id);
                  onChange({
                    stateId: stateItem.id,
                    stateName: stateItem.name,
                    districtId: firstDistrict.id,
                    districtName: firstDistrict.name,
                    localBodyId: firstBody.id,
                    localBodyName: firstBody.name,
                    localBodyType: firstBody.type,
                  });
                }
              }}
            />
          );
        })}
      </View>

      {selectedDistrict ? (
        <>
          <SectionHeader title="District" subtitle={`Within ${selectedState.name}`} />
          <View style={styles.chipRow}>
            {selectedState.districts.map((district) => {
              const isSelected = district.id === selectedDistrict.id;
              return (
                <AppButton
                  key={district.id}
                  label={district.name}
                  size="sm"
                  variant={isSelected ? 'secondary' : 'outline'}
                  onPress={() => {
                    setSelectedDistrictId(district.id);
                    const firstBody = district.localBodies[0];
                    if (firstBody) {
                      onChange({
                        stateId: selectedState.id,
                        stateName: selectedState.name,
                        districtId: district.id,
                        districtName: district.name,
                        localBodyId: firstBody.id,
                        localBodyName: firstBody.name,
                        localBodyType: firstBody.type,
                      });
                    }
                  }}
                />
              );
            })}
          </View>

          <SectionHeader
            title="Local Body"
            subtitle={`Select your local body in ${selectedDistrict.name}`}
          />
          <View style={styles.chipRow}>
            {selectedDistrict.localBodies.map((body) => {
              const isSelected = body.id === value.localBodyId;
              return (
                <AppButton
                  key={body.id}
                  label={body.name}
                  size="sm"
                  variant={isSelected ? 'primary' : 'outline'}
                  onPress={() =>
                    onChange({
                      stateId: selectedState.id,
                      stateName: selectedState.name,
                      districtId: selectedDistrict.id,
                      districtName: selectedDistrict.name,
                      localBodyId: body.id,
                      localBodyName: body.name,
                      localBodyType: body.type,
                    })
                  }
                />
              );
            })}
          </View>

          <AppCard variant="filled">
            <StatusBadge label={value.localBodyType} variant="official" icon="business-outline" />
            <AppText variant="bodyStrong" color="brand">
              {value.localBodyName}, {value.districtName}, {value.stateName}
            </AppText>
          </AppCard>
        </>
      ) : null}

      <InfoCallout
        variant="info"
        title="Village Directory Expansion"
        message="This initial list includes representative Tamil Nadu local bodies. Complete village Panchayat mapping and other Indian states/UTs are planned in upcoming phases."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
