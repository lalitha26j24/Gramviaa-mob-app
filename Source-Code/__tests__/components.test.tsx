import { fireEvent, render, screen } from '@testing-library/react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  BottomNavigation,
  EmptyState,
  ErrorState,
  GramviaLogo,
  InfoCallout,
  LoadingScreen,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { ThemeProvider } from '@/theme';

function renderWithTheme(ui: React.ReactElement) {
  return render(<ThemeProvider initialMode="light">{ui}</ThemeProvider>);
}

describe('Phase 2 reusable UI components', () => {
  it('renders AppText, AppCard, SectionHeader, StatusBadge, InfoCallout, and GramviaLogo', async () => {
    const onSectionAction = jest.fn();
    await renderWithTheme(
      <>
        <GramviaLogo />
        <AppText variant="h1">Citizen Services</AppText>
        <SectionHeader
          title="Popular Services"
          subtitle="Verified guidance"
          actionLabel="See all"
          onActionPress={onSectionAction}
        />
        <AppCard variant="outlined">
          <StatusBadge label="Official Source" variant="official" />
        </AppCard>
        <InfoCallout
          variant="official"
          title="Verified Record"
          message="Information verified against published department guidelines."
          sourceLabel="TN Rural Development"
          lastVerifiedDate="2026-12-24"
        />
      </>,
    );

    expect(screen.getByLabelText('Gramvia logo')).toBeTruthy();
    expect(screen.getByText('Citizen Services')).toBeTruthy();
    expect(screen.getByText('Popular Services')).toBeTruthy();
    expect(screen.getByText('Official Source')).toBeTruthy();
    expect(screen.getByText('Verified Record')).toBeTruthy();
    expect(screen.getByText('Source: TN Rural Development • Verified: 2026-12-24')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('See all'));
    expect(onSectionAction).toHaveBeenCalledTimes(1);
  });

  it('handles AppButton press and disabled state', async () => {
    const onPress = jest.fn();
    await renderWithTheme(
      <>
        <AppButton label="Submit" onPress={onPress} />
        <AppButton label="Disabled Action" onPress={onPress} disabled />
      </>,
    );

    await fireEvent.press(screen.getByLabelText('Submit'));
    expect(onPress).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByLabelText('Disabled Action'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('renders AppInput with error and helper text', async () => {
    const onChangeText = jest.fn();
    await renderWithTheme(
      <AppInput
        label="Village Name"
        value=""
        onChangeText={onChangeText}
        errorText="Village name is required"
        required
      />,
    );

    expect(screen.getByText('Village Name *')).toBeTruthy();
    expect(screen.getByText('Village name is required')).toBeTruthy();
    await fireEvent.changeText(screen.getByLabelText('Village Name'), 'Melur');
    expect(onChangeText).toHaveBeenCalledWith('Melur');
  });

  it('renders AppHeader and BottomNavigation interactions', async () => {
    const onBack = jest.fn();
    const onSelect = jest.fn();

    await renderWithTheme(
      <>
        <AppHeader title="Gramvia" subtitle="Tamil Nadu" onBackPress={onBack} />
        <BottomNavigation
          items={[
            { key: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
            { key: 'help', label: 'Help', icon: 'help-circle-outline', badgeCount: 2 },
          ]}
          activeKey="home"
          onSelect={onSelect}
        />
      </>,
    );

    await fireEvent.press(screen.getByLabelText('Go back'));
    expect(onBack).toHaveBeenCalledTimes(1);

    expect(screen.getByText('2')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Help'));
    expect(onSelect).toHaveBeenCalledWith('help');
  });

  it('renders LoadingScreen, EmptyState, and ErrorState with actions', async () => {
    const onEmptyAction = jest.fn();
    const onRetry = jest.fn();

    await renderWithTheme(
      <>
        <LoadingScreen inline message="Fetching guidance..." />
        <EmptyState
          title="No schemes found"
          description="Try another filter."
          actionLabel="Clear filters"
          onActionPress={onEmptyAction}
        />
        <ErrorState description="Network unavailable." onRetry={onRetry} />
      </>,
    );

    expect(screen.getByText('Fetching guidance...')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Clear filters'));
    expect(onEmptyAction).toHaveBeenCalledTimes(1);

    expect(screen.getByText('Network unavailable.')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Try Again'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
