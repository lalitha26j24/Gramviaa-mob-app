import { Platform } from 'react-native';

import { getSpeechLocale } from '@/i18n/translations';
import { SupportedLanguageCode } from '@/types';

interface WebSpeechRecognitionEvent {
  results?: {
    [index: number]: {
      [index: number]: {
        transcript?: string;
      };
    };
  };
}

interface WebSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: WebSpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechCtor = new () => WebSpeechRecognition;

function getSpeechRecognitionConstructor(): SpeechCtor | null {
  if (Platform.OS !== 'web') {
    return null;
  }
  const win = globalThis as unknown as {
    SpeechRecognition?: SpeechCtor;
    webkitSpeechRecognition?: SpeechCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isWebVoiceSearchSupported(): boolean {
  return Boolean(getSpeechRecognitionConstructor());
}

export interface VoiceSearchCallbacks {
  language: SupportedLanguageCode;
  onTranscript: (text: string) => void;
  onError: (message: string) => void;
  onEnd: () => void;
}

export function startWebVoiceSearch(callbacks: VoiceSearchCallbacks): WebSpeechRecognition | null {
  const Ctor = getSpeechRecognitionConstructor();
  if (!Ctor) {
    callbacks.onError(
      'Live browser voice capture is not available on this device. Use your keyboard microphone or tap a spoken-phrase example below.',
    );
    callbacks.onEnd();
    return null;
  }

  try {
    const recognition = new Ctor();
    recognition.lang = getSpeechLocale(callbacks.language);
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        callbacks.onTranscript(transcript);
      }
    };
    recognition.onerror = (event) => {
      const err = event.error;
      if (err === 'not-allowed') {
        callbacks.onError(
          'Microphone permission was denied. Please allow access or type your query.',
        );
      } else {
        callbacks.onError(
          'Could not capture speech clearly. Please try again or type your search.',
        );
      }
    };
    recognition.onend = () => callbacks.onEnd();

    recognition.start();
    return recognition;
  } catch {
    callbacks.onError('Unable to start voice search right now.');
    callbacks.onEnd();
    return null;
  }
}
