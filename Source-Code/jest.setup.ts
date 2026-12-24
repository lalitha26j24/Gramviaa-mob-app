// Shared Jest test setup for Gramvia.
// Mock @expo/vector-icons to avoid async font loading in unit tests.
jest.mock('@expo/vector-icons', () => {
  /* eslint-disable @typescript-eslint/no-require-imports */
  const React = require('react');
  const { Text } = require('react-native');
  /* eslint-enable @typescript-eslint/no-require-imports */

  function MockIcon({ name, testID }: { name: string; testID?: string }) {
    return React.createElement(Text, { testID: testID ?? `icon-${name}` }, name);
  }

  return {
    Ionicons: MockIcon,
  };
});
