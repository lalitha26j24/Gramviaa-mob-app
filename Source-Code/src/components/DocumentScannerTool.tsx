import { useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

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
import {
  captureDocumentWithCamera,
  ensureSecureVaultKey,
  extractTextFromDocumentImage,
  loadScannedDocuments,
  pickDocumentFromGallery,
  saveScannedDocuments,
} from '@/services/documentScannerService';
import { useTheme } from '@/theme';
import { ScannedDocumentCategory, ScannedDocumentRecord } from '@/types/documentScanner';
import {
  classifyDocumentText,
  detectSensitiveData,
  filterAndSortDocuments,
  SCANNED_CATEGORY_LABELS,
} from '@/utils/documentClassifier';

const CATEGORY_FILTERS: (ScannedDocumentCategory | 'all')[] = [
  'all',
  'property_tax',
  'land_record',
  'certificate',
  'utility_bill',
  'application_letter',
  'family_card',
  'other',
];

export function DocumentScannerTool() {
  const { theme } = useTheme();
  const [docs, setDocs] = useState<ScannedDocumentRecord[]>([]);
  const [vaultMode, setVaultMode] = useState<'secure_key_indexed' | 'local_app_storage'>(
    'local_app_storage',
  );

  // Active scanner / draft state
  const [previewUri, setPreviewUri] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState('');
  const [extractedText, setExtractedText] = useState('');
  const [notes, setNotes] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [manualCategory, setManualCategory] = useState<ScannedDocumentCategory | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [ocrStatus, setOcrStatus] = useState('');

  // Organizer filter / sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<ScannedDocumentCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'title'>('newest');

  useEffect(() => {
    let active = true;
    Promise.all([loadScannedDocuments(), ensureSecureVaultKey()])
      .then(([loadedDocs, protection]) => {
        if (!active) return;
        setDocs(loadedDocs);
        setVaultMode(protection);
      })
      .catch(() => {
        // Ignore initialization errors safely.
      });
    return () => {
      active = false;
    };
  }, []);

  const classification = useMemo(
    () => classifyDocumentText(title, extractedText),
    [title, extractedText],
  );
  const effectiveCategory = manualCategory ?? classification.category;

  const sensitiveWarning = useMemo(
    () => detectSensitiveData(`${title} ${extractedText} ${notes}`),
    [title, extractedText, notes],
  );

  const visibleDocs = useMemo(
    () => filterAndSortDocuments(docs, searchQuery, filterCategory, sortBy),
    [docs, searchQuery, filterCategory, sortBy],
  );

  const handleCameraScan = async () => {
    const res = await captureDocumentWithCamera();
    setStatusMessage(res.message);
    if (res.ok && res.uri) {
      setPreviewUri(res.uri);
      const ocr = await extractTextFromDocumentImage(res.uri, extractedText);
      setOcrStatus(ocr.statusMessage);
    }
  };

  const handleGalleryPick = async () => {
    const res = await pickDocumentFromGallery();
    setStatusMessage(res.message);
    if (res.ok && res.uri) {
      setPreviewUri(res.uri);
      const ocr = await extractTextFromDocumentImage(res.uri, extractedText);
      setOcrStatus(ocr.statusMessage);
    }
  };

  const handleRunOcrCheck = async () => {
    const res = await extractTextFromDocumentImage(previewUri, extractedText);
    setOcrStatus(res.statusMessage);
  };

  const handleSaveDocument = () => {
    const cleanTitle = title.trim();
    if (cleanTitle.length < 2) {
      setStatusMessage('Please enter a document title (at least 2 characters) before saving.');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    const record: ScannedDocumentRecord = {
      id: `scan-${Date.now()}`,
      title: cleanTitle,
      category: effectiveCategory,
      imageUri: previewUri,
      extractedText: extractedText.trim(),
      notes: notes.trim(),
      tags,
      createdAt: new Date().toISOString().slice(0, 10),
      storageProtection: vaultMode,
    };

    const nextDocs = [record, ...docs];
    setDocs(nextDocs);
    void saveScannedDocuments(nextDocs);

    setPreviewUri(undefined);
    setTitle('');
    setExtractedText('');
    setNotes('');
    setTagsInput('');
    setManualCategory(null);
    setOcrStatus('');
    setStatusMessage('Document saved to your private on-device organizer.');
  };

  const handleDeleteDocument = (id: string) => {
    const nextDocs = docs.filter((item) => item.id !== id);
    setDocs(nextDocs);
    void saveScannedDocuments(nextDocs);
    setStatusMessage('Document removed from this device.');
  };

  return (
    <View style={styles.container}>
      <InfoCallout
        variant="official"
        icon="shield-checkmark-outline"
        title="Privacy-First Document Scanner"
        message={`Permissions are requested only when you tap Scan or Import. Vault status: ${
          vaultMode === 'secure_key_indexed'
            ? 'SecureStore vault key active'
            : 'Local device storage'
        }. Never scan or store Aadhaar numbers, OTPs, or banking credentials.`}
      />

      {/* 1. Scan or Import */}
      <SectionHeader
        title="1. Scan or Import Document"
        subtitle="Use camera or photo library with explicit permission"
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          <AppButton
            label="Scan with Camera"
            leftIcon="camera-outline"
            size="sm"
            onPress={() => {
              void handleCameraScan();
            }}
          />
          <AppButton
            label="Import from Gallery"
            leftIcon="image-outline"
            size="sm"
            variant="secondary"
            onPress={() => {
              void handleGalleryPick();
            }}
          />
        </View>

        {previewUri ? (
          <View style={styles.previewBlock}>
            <Image
              source={{ uri: previewUri }}
              style={[
                styles.previewImage,
                { borderRadius: theme.radii.md, borderColor: theme.colors.border },
              ]}
              resizeMode="cover"
              accessibilityLabel="Scanned document preview"
            />
            <AppButton
              label="Remove Preview"
              variant="ghost"
              size="sm"
              leftIcon="close-circle-outline"
              onPress={() => setPreviewUri(undefined)}
            />
          </View>
        ) : null}

        {statusMessage ? (
          <InfoCallout variant="info" title="Scanner Status" message={statusMessage} />
        ) : null}
      </AppCard>

      {/* 2. OCR & Classification */}
      <SectionHeader
        title="2. OCR Text & Auto-Classification"
        subtitle="Classify documents accurately before organizing"
      />
      <AppCard variant="elevated">
        <AppInput
          label="Document Title"
          placeholder="e.g., Property Tax Receipt 2026"
          value={title}
          onChangeText={setTitle}
          required
        />
        <AppInput
          label="Extracted / Key Text (OCR Input)"
          placeholder="Paste or type headings/text visible on the document..."
          value={extractedText}
          onChangeText={setExtractedText}
          multiline
          numberOfLines={3}
        />
        <AppButton
          label="Run OCR / Classification Check"
          leftIcon="scan-outline"
          size="sm"
          variant="outline"
          onPress={() => {
            void handleRunOcrCheck();
          }}
        />
        {ocrStatus ? (
          <AppText variant="caption" color="secondary">
            {ocrStatus}
          </AppText>
        ) : null}

        <View style={styles.chipRow}>
          <StatusBadge
            label={`Detected: ${SCANNED_CATEGORY_LABELS[effectiveCategory]}`}
            variant="official"
          />
          <StatusBadge
            label={`Confidence: ${classification.confidence}`}
            variant={
              classification.confidence === 'high'
                ? 'success'
                : classification.confidence === 'medium'
                  ? 'info'
                  : 'warning'
            }
          />
        </View>

        <AppText variant="caption" color="muted">
          Override category if needed:
        </AppText>
        <View style={styles.chipRow}>
          {CATEGORY_FILTERS.filter((c): c is ScannedDocumentCategory => c !== 'all').map((cat) => (
            <AppButton
              key={cat}
              label={SCANNED_CATEGORY_LABELS[cat]}
              size="sm"
              variant={effectiveCategory === cat ? 'secondary' : 'outline'}
              onPress={() => setManualCategory(cat)}
            />
          ))}
        </View>

        <AppInput
          label="Tags (Comma-separated, Optional)"
          placeholder="e.g., house, tax, ward-4"
          value={tagsInput}
          onChangeText={setTagsInput}
        />
        <AppInput
          label="Preparation Notes (Optional)"
          placeholder="e.g., Carry original when visiting Panchayat office"
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={2}
        />

        {sensitiveWarning.detected ? (
          <InfoCallout
            variant="error"
            icon="warning-outline"
            title="Sensitive Data Warning"
            message={`${sensitiveWarning.reasons.join(' ')} Please remove Aadhaar, OTP, or banking credentials before saving.`}
          />
        ) : null}

        <AppButton
          label="Save to Secure Organizer"
          leftIcon="lock-closed-outline"
          onPress={handleSaveDocument}
          fullWidth
        />
      </AppCard>

      {/* 3. Document Organizer */}
      <SectionHeader
        title={`3. Organized Documents (${docs.length})`}
        subtitle="Search, filter by folder, sort, preview, or delete"
      />
      <AppInput
        label="Search Saved Documents"
        placeholder="Search by title, notes, text, or tag..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        leftIcon="search-outline"
        rightIcon={searchQuery ? 'close-circle' : undefined}
        rightIconAccessibilityLabel="Clear document search"
        onRightIconPress={() => setSearchQuery('')}
      />

      <View style={styles.chipRow}>
        {(['newest', 'oldest', 'title'] as const).map((mode) => (
          <AppButton
            key={mode}
            label={`Sort: ${mode[0].toUpperCase()}${mode.slice(1)}`}
            size="sm"
            variant={sortBy === mode ? 'primary' : 'outline'}
            onPress={() => setSortBy(mode)}
          />
        ))}
      </View>

      <View style={styles.chipRow}>
        {CATEGORY_FILTERS.map((cat) => (
          <AppButton
            key={`flt-${cat}`}
            label={SCANNED_CATEGORY_LABELS[cat]}
            size="sm"
            variant={filterCategory === cat ? 'secondary' : 'outline'}
            onPress={() => setFilterCategory(cat)}
          />
        ))}
      </View>

      {visibleDocs.length === 0 ? (
        <EmptyState
          title="No documents saved yet"
          description="Scan a document or add a civic reference note above to organize it privately on this device."
        />
      ) : (
        <View style={styles.list}>
          {visibleDocs.map((doc) => (
            <AppCard key={doc.id} variant="elevated">
              <View style={styles.chipRow}>
                <StatusBadge label={SCANNED_CATEGORY_LABELS[doc.category]} variant="official" />
                <StatusBadge
                  label={
                    doc.storageProtection === 'secure_key_indexed'
                      ? 'Vault Key Protected'
                      : 'Local Storage'
                  }
                  variant="success"
                  icon="lock-closed-outline"
                />
              </View>
              <AppText variant="h3" color="brand">
                {doc.title}
              </AppText>
              <AppText variant="caption" color="muted">
                Saved: {doc.createdAt}
                {doc.tags.length > 0 ? ` • Tags: ${doc.tags.join(', ')}` : ''}
              </AppText>
              {doc.imageUri ? (
                <Image
                  source={{ uri: doc.imageUri }}
                  style={[
                    styles.cardThumb,
                    { borderRadius: theme.radii.sm, borderColor: theme.colors.border },
                  ]}
                  resizeMode="cover"
                />
              ) : null}
              {doc.extractedText ? (
                <AppText variant="caption" color="secondary" numberOfLines={3}>
                  Text: {doc.extractedText}
                </AppText>
              ) : null}
              {doc.notes ? (
                <AppText variant="caption" color="muted">
                  Notes: {doc.notes}
                </AppText>
              ) : null}
              <AppButton
                label="Delete Document"
                variant="ghost"
                size="sm"
                leftIcon="trash-outline"
                onPress={() => handleDeleteDocument(doc.id)}
              />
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
  previewBlock: {
    gap: 8,
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderWidth: 1,
  },
  cardThumb: {
    width: '100%',
    height: 120,
    borderWidth: 1,
  },
  list: {
    gap: 10,
  },
});
