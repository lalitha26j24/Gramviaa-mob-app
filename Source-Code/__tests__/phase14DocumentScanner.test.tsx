import { fireEvent, render, screen } from '@testing-library/react-native';
import * as ImagePicker from 'expo-image-picker';

import { DocumentScannerScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import {
  classifyDocumentText,
  detectSensitiveData,
  filterAndSortDocuments,
} from '@/utils/documentClassifier';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 14 Smart Document Scanner', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('classifies civic documents accurately and flags sensitive data warnings', () => {
    const tax = classifyDocumentText('House Tax 2026', 'Property tax assessment receipt paid.');
    expect(tax.category).toBe('property_tax');
    expect(tax.confidence).toBe('high');

    const patta = classifyDocumentText('Land copy', 'Survey number Patta Chitta document');
    expect(patta.category).toBe('land_record');

    const sensitive = detectSensitiveData('Aadhaar 1234 5678 9012 and OTP 445566');
    expect(sensitive.detected).toBe(true);
    expect(sensitive.reasons.length).toBeGreaterThanOrEqual(2);

    const safe = detectSensitiveData('Property tax receipt Ward 4 paid');
    expect(safe.detected).toBe(false);
  });

  it('filters and sorts organized documents by title and date', () => {
    const docs = [
      {
        id: '1',
        title: 'Water Bill',
        category: 'utility_bill' as const,
        extractedText: 'water meter',
        notes: '',
        tags: ['home'],
        createdAt: '2026-12-20',
        storageProtection: 'secure_key_indexed' as const,
      },
      {
        id: '2',
        title: 'Assessment Receipt',
        category: 'property_tax' as const,
        extractedText: 'house tax',
        notes: '',
        tags: ['tax'],
        createdAt: '2026-12-25',
        storageProtection: 'secure_key_indexed' as const,
      },
    ];

    expect(filterAndSortDocuments(docs, '', 'all', 'title').map((d) => d.id)).toEqual(['2', '1']);
    expect(
      filterAndSortDocuments(docs, 'meter', 'utility_bill', 'newest').map((d) => d.id),
    ).toEqual(['1']);
  });

  it('requests camera permission, previews scan, warns on Aadhaar/OTP, saves, and deletes document', async () => {
    await render(wrap(<DocumentScannerScreen />));

    expect(screen.getByText('Smart Document Scanner')).toBeTruthy();

    // Scan with camera (requests permission explicitly)
    await fireEvent.press(screen.getByRole('button', { name: 'Scan with Camera' }));
    expect(ImagePicker.requestCameraPermissionsAsync).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText('Scanned document preview')).toBeTruthy();

    // Enter title + sensitive warning check
    await fireEvent.changeText(
      screen.getByLabelText('Document Title'),
      'Property Tax Receipt Ward 4',
    );
    await fireEvent.changeText(
      screen.getByLabelText('Extracted / Key Text (OCR Input)'),
      'Property tax paid receipt Aadhaar 1234 5678 9012',
    );
    expect(screen.getByText('Sensitive Data Warning')).toBeTruthy();

    // Remove sensitive info and save
    await fireEvent.changeText(
      screen.getByLabelText('Extracted / Key Text (OCR Input)'),
      'Property tax assessment receipt paid',
    );
    await fireEvent.changeText(
      screen.getByLabelText('Tags (Comma-separated, Optional)'),
      'tax, home',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Save to Secure Organizer' }));

    expect(screen.getByText('3. Organized Documents (1)')).toBeTruthy();
    expect(screen.getByText('Property Tax Receipt Ward 4')).toBeTruthy();

    // Delete document
    await fireEvent.press(screen.getByRole('button', { name: 'Delete Document' }));
    expect(screen.getByText('3. Organized Documents (0)')).toBeTruthy();
  }, 15000);
});
