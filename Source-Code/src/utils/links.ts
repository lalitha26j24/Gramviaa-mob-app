import { Linking } from 'react-native';

/**
 * Safely opens verified HTTPS government portal links.
 */
export function openExternalUrl(url: string): void {
  if (!/^https:\/\//i.test(url)) {
    return;
  }
  Linking.canOpenURL(url)
    .then((supported) => {
      if (supported) {
        return Linking.openURL(url);
      }
      return undefined;
    })
    .catch(() => {
      // Ignore link launch errors in unsupported test/offline environments.
    });
}
