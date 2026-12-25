import * as Speech from 'expo-speech';

import { getSpeechLocale } from '@/i18n/translations';
import { SupportedLanguageCode } from '@/types';
import { InteractiveGuide } from '@/types/interactiveGuides';

export function buildGuideNarrationText(guide: InteractiveGuide): string {
  const parts = [
    guide.title,
    `In simple words: ${guide.inSimpleWords}`,
    `Who can apply: ${guide.whoCanApply}`,
    `Where to apply: ${guide.whereToApply}`,
    `Official fees: ${guide.officialFees.note}`,
    `What happens next: ${guide.whatHappensNext}`,
  ];
  return parts.join('. ');
}

export function startReadAloud(
  text: string,
  options?: {
    language?: SupportedLanguageCode | string;
    rate?: number;
    onDone?: () => void;
    onError?: () => void;
  },
): void {
  const rawLang = options?.language ?? 'en';
  const resolvedLocale =
    rawLang === 'en' || rawLang === 'ta' || rawLang === 'hi' ? getSpeechLocale(rawLang) : rawLang;

  try {
    Speech.stop();
    Speech.speak(text, {
      language: resolvedLocale,
      rate: options?.rate ?? 0.95,
      onDone: options?.onDone,
      onStopped: options?.onDone,
      onError: options?.onError,
    });
  } catch {
    options?.onError?.();
  }
}

export function stopReadAloud(): void {
  try {
    Speech.stop();
  } catch {
    // Ignore stop errors in unsupported/test environments.
  }
}
